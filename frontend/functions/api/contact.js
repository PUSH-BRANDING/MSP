const MAX_FILE_BYTES = 10 * 1024 * 1024 // 10 MB
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
  }[c]))

const cleanStr = (v, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer)
  const chunks = []
  const chunkSize = 0x8000
  for (let i = 0; i < bytes.length; i += chunkSize) {
    chunks.push(String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize)))
  }
  return btoa(chunks.join(''))
}

function encodeGraphPath(filePath) {
  return String(filePath)
    .replace(/^\/+/, '')
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/')
}

async function getMicrosoftGraphToken(env) {
  const tenantId = env.MICROSOFT_TENANT_ID
  const clientId = env.MICROSOFT_CLIENT_ID
  const clientSecret = env.MICROSOFT_CLIENT_SECRET

  if (!tenantId || !clientId || !clientSecret) {
    throw new Error('Missing Microsoft Graph OAuth credentials in environment variables')
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    scope: 'https://graph.microsoft.com/.default',
    grant_type: 'client_credentials',
  })

  const res = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    }
  )

  const data = await res.json()
  if (!res.ok || !data.access_token) {
    throw new Error(`Microsoft token error: ${data.error_description || data.error || res.status}`)
  }
  return data.access_token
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

async function parseSubmission(request) {
  const contentType = request.headers.get('content-type') || ''

  if (contentType.includes('multipart/form-data')) {
    const fd = await request.formData()
    const fileEntry = fd.get('file')
    const hasFile = fileEntry && typeof fileEntry === 'object' && typeof fileEntry.arrayBuffer === 'function' && fileEntry.size > 0
    return {
      raw: {
        name: fd.get('name'),
        company: fd.get('company'),
        email: fd.get('email'),
        phone: fd.get('phone'),
        projectType: fd.get('projectType'),
        location: fd.get('location'),
        role: fd.get('role'),
        service: fd.get('service'),
        message: fd.get('message'),
      },
      file: hasFile ? fileEntry : null,
    }
  }

  const json = await request.json()
  return { raw: json || {}, file: null }
}

export async function onRequestPost({ request, env }) {
  try {
    const { raw, file } = await parseSubmission(request)

    const fields = {
      name: cleanStr(raw.name, 120),
      company: cleanStr(raw.company, 160),
      email: cleanStr(raw.email, 254),
      phone: cleanStr(raw.phone, 60),
      projectType: cleanStr(raw.projectType, 120),
      location: cleanStr(raw.location, 160),
      role: cleanStr(raw.role, 120),
      service: cleanStr(raw.service, 120),
      message: cleanStr(raw.message, 5000),
      attachmentName: file ? cleanStr(file.name, 200) : '',
    }

    if (
      !fields.name ||
      !fields.company ||
      !fields.email ||
      !fields.phone ||
      !fields.message ||
      !EMAIL_RE.test(fields.email)
    ) {
      return Response.json(
        { ok: false, success: false, error: 'Please fill in all required fields with a valid email address.' },
        { status: 400 }
      )
    }

    if (file && file.size > MAX_FILE_BYTES) {
      return Response.json(
        { ok: false, success: false, error: 'Attachment must be 10 MB or smaller.' },
        { status: 400 }
      )
    }

    const senderEmail = env.MICROSOFT_SENDER_EMAIL
    const recipientEmail = env.MICROSOFT_TO_EMAIL || senderEmail
    if (!senderEmail) {
      throw new Error('MICROSOFT_SENDER_EMAIL is not configured')
    }

    const token = await getMicrosoftGraphToken(env)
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

    if (file) {
      const buf = await file.arrayBuffer()
      mailMessage.attachments = [
        {
          '@odata.type': '#microsoft.graph.fileAttachment',
          name: file.name || 'attachment',
          contentType: file.type || 'application/octet-stream',
          contentBytes: arrayBufferToBase64(buf),
        },
      ]
    }

    const mailRes = await fetch(
      `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(senderEmail)}/sendMail`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: mailMessage,
          saveToSentItems: true,
        }),
      }
    )

    if (!mailRes.ok) {
      const errText = await mailRes.text()
      console.error('Outlook sendMail failed:', mailRes.status, errText)
      return Response.json(
        { ok: false, success: false, error: 'Failed to send enquiry email.' },
        { status: 502 }
      )
    }

    // Action 2: Append enquiry row to OneDrive Excel workbook (isolated try/catch so email success is preserved)
    const excelUserId = env.MICROSOFT_EXCEL_USER_ID || senderEmail
    const excelFilePath = env.MICROSOFT_EXCEL_FILE_PATH
    const excelTable = env.MICROSOFT_EXCEL_TABLE_NAME || 'Table1'

    if (excelUserId && excelFilePath) {
      try {
        const lookupRes = await fetch(
          `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(excelUserId)}/drive/root:/${encodeGraphPath(excelFilePath)}`,
          { headers: { Authorization: `Bearer ${token}` } }
        )

        if (!lookupRes.ok) {
          throw new Error(`Excel file lookup failed (${lookupRes.status}): ${await lookupRes.text()}`)
        }

        const fileInfo = await lookupRes.json()
        const driveId = fileInfo?.parentReference?.driveId
        const fileId = fileInfo?.id

        if (!driveId || !fileId) {
          throw new Error('Could not resolve OneDrive driveId or fileId for Excel workbook')
        }

        const rowRes = await fetch(
          `https://graph.microsoft.com/v1.0/drives/${encodeURIComponent(driveId)}/items/${encodeURIComponent(fileId)}/workbook/tables/${encodeURIComponent(excelTable)}/rows/add`,
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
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
            }),
          }
        )

        if (!rowRes.ok) {
          throw new Error(`Excel row append failed (${rowRes.status}): ${await rowRes.text()}`)
        }
      } catch (excelErr) {
        console.error('OneDrive Excel append error:', excelErr)
      }
    }

    return Response.json({ ok: true, success: 'Enquiry submitted successfully' })
  } catch (err) {
    console.error('Contact API error:', err)
    return Response.json(
      { ok: false, success: false, error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    )
  }
}
