/**
 * Lilaba Education — Google Sheets Enquiry Webhook (Google Apps Script)
 *
 * 1-Minute Setup:
 * 1. Create a new Google Sheet named "Lilaba Education Enquiries".
 * 2. In Row 1, add headers:
 *    Timestamp | Name | Phone | Standard | Preferred Batch | Message | Source
 * 3. Click Extensions -> Apps Script, delete existing code, and paste this script.
 * 4. Click Deploy -> New deployment -> Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the generated Web App URL (https://script.google.com/macros/s/.../exec)
 *    and set it as VITE_GOOGLE_SHEET_WEBHOOK_URL in Vercel Environment Variables
 *    (or share it to configure automatically).
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Name',
        'Phone',
        'Standard',
        'Preferred Batch',
        'Message',
        'Source',
        'Status',
      ]);
    }

    sheet.appendRow([
      data.timestamp || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      data.name || '',
      data.phone || '',
      data.studentClass || '',
      data.preferredBatch || '',
      data.message || '',
      data.source || 'Website',
      'New',
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: 'ok' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
