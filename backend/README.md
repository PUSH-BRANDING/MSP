# MSP Contact API Setup (Outlook + OneDrive Excel)

This project supports **both**:
1. **Production on Cloudflare Pages** via [frontend/functions/api/contact.js](../frontend/functions/api/contact.js) (serverless Web `fetch` — no Express server needed in production).
2. **Local development** via [backend/server.js](./server.js) (`Express` + `@azure/msal-node` + `@microsoft/microsoft-graph-client` on port `5000`, proxied by Vite `/api`).

Both send an HTML quotation email (with optional drawing/spec file attachment up to 10 MB) via **Microsoft Outlook** and append a row into **OneDrive Excel Online (`Table1`)** using the **Microsoft Graph API**.

> **Prerequisite:** Your client must have a **Microsoft 365 Business** account (`@modernprojects.sa`) with Exchange Online and OneDrive for Business. Personal `@outlook.com` / `@hotmail.com` accounts do not support App-only Client Credentials permissions.

---

## 1. Azure App Registration (`portal.azure.com`)

1. Sign in to [https://portal.azure.com](https://portal.azure.com) with the client's Microsoft 365 admin account.
2. Open **Microsoft Entra ID** → **App registrations** → **New registration**.
   - Name: `MSP Website Contact API`
   - Supported account types: **Accounts in this organizational directory only (Single tenant)**
   - Click **Register**.
3. Copy from the **Overview** page:
   - **Application (client) ID** → `MICROSOFT_CLIENT_ID`
   - **Directory (tenant) ID** → `MICROSOFT_TENANT_ID`
4. Go to **Certificates & secrets** → **Client secrets** → **New client secret**:
   - Copy the **Value** immediately (not the Secret ID) → `MICROSOFT_CLIENT_SECRET`.

---

## 2. Grant Microsoft Graph Application Permissions

1. Inside the App Registration, open **API permissions** → **Add a permission** → **Microsoft Graph** → **Application permissions** *(not Delegated)*.
2. Add both permissions:
   - `Mail.Send`
   - `Files.ReadWrite.All`
3. Click **Grant admin consent for [Organization]** and confirm both show a green **Granted** checkmark.

---

## 3. Create the OneDrive Excel Workbook (`Table1`)

1. Sign in to OneDrive using the Microsoft 365 account set in `MICROSOFT_EXCEL_USER_ID` (e.g. `info@modernprojects.sa`).
2. Create an Excel workbook at the root of OneDrive named:
   `MSP Website Enquiries.xlsx`
3. In Row 1 (`A1:K1`), enter these exact headers:
   `Name` | `Company` | `Email` | `Phone` | `Project Type` | `Location` | `Role` | `Service Needed` | `Message` | `Attachment` | `Date`
4. Select `A1:K2` → **Insert** → **Table** → check **My table has headers** → **OK**.
5. Click inside the table → **Table Design** tab → verify **Table Name** is `Table1` (top left).

---

## 4. Deploy to Cloudflare Pages

1. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select the `MSP` repository and set:
   - **Production branch:** `main`
   - **Framework preset:** `Vite`
   - **Root directory:** `frontend`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   *(Note: [frontend/vite.config.js](../frontend/vite.config.js) automatically switches `base` to `'/'` when Cloudflare sets `CF_PAGES=1`, and keeps `'/MSP/'` for GitHub Pages.)*
3. Under **Settings → Environment variables (Production)**, add:
   - `MICROSOFT_TENANT_ID`
   - `MICROSOFT_CLIENT_ID`
   - `MICROSOFT_CLIENT_SECRET` *(mark as Secret / Encrypted)*
   - `MICROSOFT_SENDER_EMAIL` (e.g. `info@modernprojects.sa`)
   - `MICROSOFT_TO_EMAIL` (e.g. `info@modernprojects.sa`)
   - `MICROSOFT_EXCEL_USER_ID` (e.g. `info@modernprojects.sa`)
   - `MICROSOFT_EXCEL_FILE_PATH` (`MSP Website Enquiries.xlsx`)
   - `MICROSOFT_EXCEL_TABLE_NAME` (`Table1`)
4. Redeploy once after adding environment variables so Cloudflare Pages Functions pick them up.
5. Test `/api/health` (`GET https://<your-site>.pages.dev/api/health`) and submit the Contact Us form.

---

## 5. Local Development Testing

```bash
cd backend
cp .env.example .env   # fill in your Microsoft values
npm install
npm run dev            # runs Express on http://localhost:5000
```

In a second terminal:
```bash
cd frontend
npm run dev            # Vite proxies /api/* to http://localhost:5000
```
