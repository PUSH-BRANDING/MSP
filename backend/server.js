require('dotenv/config')
const express = require('express')
const cors = require('cors')
const multer = require('multer')
const { ConfidentialClientApplication } = require('@azure/msal-node')
const { Client } = require('@microsoft/microsoft-graph-client')

const app = express()
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
})

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

app.use(cors())
app.use(express.json())

const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
  }[c]))

const cleanStr = (v, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

function encodeGraphPath(filePath) {
  return String(filePath)
    .replace(/^\/+/, '')
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/')
}

let msalApp = null
function getMsalClient() {
  if (!process.env.MICROSOFT_CLIENT_ID || !process.env.MICROSOFT_TENANT_ID || !process.env.MICROSOFT_CLIENT_SECRET) {
    throw new Error('Missing MICROSOFT_CLIENT_ID, MICROSOFT_TENANT_ID, or MICROSOFT_CLIENT_SECRET')
  }
  if (!msalApp) {
    msalApp = new ConfidentialClientApplication({
      auth: {
        clientId: process.env.MICROSOFT_CLIENT_ID,
        authority: `https://login.microsoftonline.com/${process.env.MICROSOFT_TENANT_ID}`,
        clientSecret: process.env.MICROSOFT_CLIENT_SECRET,
      },
    })
  }
  return msalApp
}

async function getGraphClient() {
  const result = await getMsalClient().acquireTokenByClientCredential({
    scopes: ['https://graph.microsoft.com/.default'],
  })
  if (!result || !result.accessToken) {
    throw new Error('Failed to acquire Microsoft Graph access token')
  }
  return Client.init({
    authProvider: (done) => done(null, result.accessToken),
  })
}

function buildEmailHtml(fields, submittedAt) {
  const rows = [
    ['Name', fields.name],
    ['Company', fields.company],
    ['Email', fields.email],
    ['Phone / WhatsApp', fields.phone],
    ['Project Type', fields.projectType || '—'],
    ['Project Location', fields.location || '—'],
    ['Role', fields.role || '—'],
    ['Service Needed', fields.service || '—'],
    ['Message', fields.message],
    ['Attachment', fields.attachmentName || 'None'],
    ['Submitted (KSA)', submittedAt],
  ]

  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #E2E2E2;width:170px;font-weight:600;color:#555555;vertical-align:top;">${esc(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #E2E2E2;color:#000000;white-space:pre-line;">${esc(value)}</td>
        </tr>`
    )
    .join('')

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E2E2;">
      <div style="background:#000000;padding:20px 24px;border-bottom:3px solid #C9A464;">
        <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C9A464;font-weight:600;">Modern Specialties for Projects (MSP)</div>
        <h2 style="margin:6px 0 0;color:#FFFFFF;font-size:20px;font-weight:400;">New Quotation / Website Enquiry</h2>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
        ${rowsHtml}
      </table>
    </div>`
}

app.get(['/', '/api', '/api/health'], (_, res) => {
  res.json({
    ok: true,
    status: 'ok',
    message: 'Modern Specialties for Projects (MSP) Backend API is running',
  })
})

app.post(['/api/contact', '/contact'], upload.single('file'), async (req, res) => {
  const b = req.body || {}
  const fields = {
    name: cleanStr(b.name, 120),
    company: cleanStr(b.company, 160),
    email: cleanStr(b.email, 254),
    phone: cleanStr(b.phone, 60),
    projectType: cleanStr(b.projectType, 120),
    location: cleanStr(b.location, 160),
    role: cleanStr(b.role, 120),
    service: cleanStr(b.service, 120),
    message: cleanStr(b.message, 5000),
    attachmentName: req.file ? cleanStr(req.file.originalname, 200) : '',
  }

  if (
    !fields.name ||
    !fields.company ||
    !fields.email ||
    !fields.phone ||
    !fields.message ||
    !EMAIL_RE.test(fields.email)
  ) {
    return res.status(400).json({ ok: false, error: 'All required fields must be valid' })
  }

  try {
    const senderEmail = process.env.MICROSOFT_SENDER_EMAIL
    const recipientEmail = process.env.MICROSOFT_TO_EMAIL || senderEmail
    if (!senderEmail) {
      throw new Error('MICROSOFT_SENDER_EMAIL is not configured')
    }

    const graphClient = await getGraphClient()
    const submittedAt = new Date().toLocaleString('en-GB', { timeZone: 'Asia/Riyadh' })

    const mailMessage = {
      subject: `Quotation request: ${fields.company} (${fields.name})`,
      body: {
        contentType: 'HTML',
        content: buildEmailHtml(fields, submittedAt),
      },
      toRecipients: [{ emailAddress: { address: recipientEmail } }],
      replyTo: [{ emailAddress: { address: fields.email, name: fields.name } }],
    }

    if (req.file) {
      mailMessage.attachments = [
        {
          '@odata.type': '#microsoft.graph.fileAttachment',
          name: req.file.originalname || 'attachment',
          contentType: req.file.mimetype || 'application/octet-stream',
          contentBytes: req.file.buffer.toString('base64'),
        },
      ]
    }

    await graphClient
      .api(`/users/${encodeURIComponent(senderEmail)}/sendMail`)
      .post({ message: mailMessage, saveToSentItems: true })

    const excelUserId = process.env.MICROSOFT_EXCEL_USER_ID || senderEmail
    const excelFilePath = process.env.MICROSOFT_EXCEL_FILE_PATH
    const excelTable = process.env.MICROSOFT_EXCEL_TABLE_NAME || 'Table1'

    if (excelUserId && excelFilePath) {
      try {
        const fileInfo = await graphClient
          .api(`/users/${encodeURIComponent(excelUserId)}/drive/root:/${encodeGraphPath(excelFilePath)}`)
          .get()

        const driveId = fileInfo?.parentReference?.driveId
        const fileId = fileInfo?.id

        if (!driveId || !fileId) {
          throw new Error('Could not resolve OneDrive driveId or fileId for Excel workbook')
        }

        await graphClient
          .api(`/drives/${encodeURIComponent(driveId)}/items/${encodeURIComponent(fileId)}/workbook/tables/${encodeURIComponent(excelTable)}/rows/add`)
          .post({
            values: [
              [
                fields.name,
                fields.company,
                fields.email,
                fields.phone,
                fields.projectType,
                fields.location,
                fields.role,
                fields.service,
                fields.message,
                fields.attachmentName || 'None',
                submittedAt,
              ],
            ],
          })
      } catch (excelErr) {
        console.error('OneDrive Excel append error:', excelErr)
      }
    }

    return res.json({ ok: true, success: 'Message sent successfully' })
  } catch (err) {
    console.error('Contact route error:', err)
    return res.status(500).json({ ok: false, error: 'Failed to send message. Please try again later.' })
  }
})

app.listen(process.env.PORT || 5000, () => console.log('MSP API running'))
