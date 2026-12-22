/**
 * Contact form → Google Sheet, for www.simonmapper.co.ke/contact
 *
 * Setup (about 5 minutes):
 *  1. Create a Google Sheet (any name). Open Extensions → Apps Script.
 *  2. Replace the code there with this whole file and click Save.
 *  3. Deploy → New deployment → type "Web app".
 *       Execute as: Me
 *       Who has access: Anyone
 *     Click Deploy, approve the permissions, and copy the Web app URL
 *     (it ends in /exec).
 *  4. In Vercel → the project → Settings → Environment Variables, add
 *       PUBLIC_SHEETS_URL = <that /exec URL>
 *     for Production (and Preview if you like), then redeploy.
 *     For local testing, put the same line in a .env file at the repo root.
 *
 * Each enquiry becomes a row on the "Enquiries" tab, and you get an email
 * notification. If you change this code later, use Deploy → Manage
 * deployments → edit → New version, so the URL stays the same.
 */

var SHEET_NAME = 'Enquiries';
var HEADERS = ['Received', 'Name', 'Email', 'Phone', 'Service', 'Message', 'Page'];
var NOTIFY = true; // set to false to stop the email notifications

function doPost(e) {
  var p = (e && e.parameter) || {};

  // Honeypot: people never fill this hidden field, bots often do
  if (p.website) return reply_({ ok: true });

  var row = {
    name: clean_(p.name, 120),
    email: clean_(p.email, 160),
    phone: clean_(p.phone, 40),
    service: clean_(p.service, 80),
    message: clean_(p.message, 3000),
    page: clean_(p.page, 300)
  };

  if (!row.name || !row.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) {
    return reply_({ ok: false, error: 'missing fields' });
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }
    sheet.appendRow([new Date(), row.name, row.email, row.phone, row.service, row.message, row.page]);
  } finally {
    lock.releaseLock();
  }

  if (NOTIFY) {
    try {
      MailApp.sendEmail({
        to: Session.getEffectiveUser().getEmail(),
        replyTo: row.email,
        subject: 'New enquiry: ' + row.service + ' from ' + row.name,
        body: 'Name: ' + row.name + '\nEmail: ' + row.email + '\nPhone: ' + (row.phone || '-') +
              '\nService: ' + row.service + '\n\n' + row.message +
              '\n\nSheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
      });
    } catch (err) {
      // The row is saved even if the email fails (for example, daily quota reached)
    }
  }

  return reply_({ ok: true });
}

// Lets you open the /exec URL in a browser to check the deployment is live
function doGet() {
  return reply_({ ok: true, service: 'simonmapper contact form' });
}

// Trims, caps length, and stops text being read as a spreadsheet formula
function clean_(value, max) {
  var s = String(value == null ? '' : value).trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
