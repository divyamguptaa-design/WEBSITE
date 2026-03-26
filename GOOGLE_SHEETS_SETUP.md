# Google Sheets Setup

Use this if the site shows:

`Form saving is not configured yet. Add GOOGLE_SHEET_WEBHOOK_URL to connect this form to your Google Sheet.`

## 1. Open your Google Sheet

Open:

`https://docs.google.com/spreadsheets/d/15CbX6i9Hwzfj8VHpqaB5tWuCjRzZmTiMNsI6eA1G4sE/edit?gid=0#gid=0`

Make sure the tab name is `Sheet1`.

Recommended header row:

1. `Submitted At`
2. `Name`
3. `Company`
4. `Email`
5. `Project Type`
6. `Message`

## 2. Add the Apps Script

In the sheet, go to `Extensions -> Apps Script`.

Replace the default script with the contents of:

`google-apps-script/Code.gs`

## 3. Deploy it as a Web App

In Apps Script:

1. Click `Deploy`
2. Click `New deployment`
3. Choose `Web app`
4. Execute as: `Me`
5. Who has access: `Anyone`
6. Click `Deploy`

Copy the generated Web App URL. It will look similar to:

`https://script.google.com/macros/s/.../exec`

## 4. Add the URL to your app

Create a local env file named `.env.local` in the project root and add:

```env
GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_WEB_APP_ID/exec
```

## 5. Restart the dev server

```bash
npm.cmd run dev
```

## 6. Test the form

Submit the contact form on the site. A new row should appear in your sheet, and the user will see:

`Thank you! Our team will shortly get in touch with you.`
