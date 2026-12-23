/**
 * Orchestware: contact form backend (Google Apps Script web app).
 *
 * Appends each website enquiry to the "Orchestware – Client Enquiries" sheet,
 * in this column order (row 1 headers):
 *
 *   A Timestamp | B Name | C Email | D Company | E Requirement |
 *   F Description | G Status ("New") | H Notes ("")
 *
 * Status and Notes make the sheet a simple CRM: update them by hand as you
 * follow up with each prospect.
 *
 * Accepts both request formats:
 *  - application/x-www-form-urlencoded (what the website sends; a CORS
 *    "simple request", so the browser needs no preflight)
 *  - JSON (handy for manual tests with curl/Postman)
 *
 * Deploy: open the Sheet → Extensions → Apps Script → paste this file →
 * Deploy → Manage deployments → Edit → Version: New version → Deploy
 * (keeps the same /exec URL). Full steps: README.md → "Google Sheets contact form".
 */

// Tab that receives enquiries. Leave '' to use the first tab of the sheet.
const SHEET_NAME = '';
// Only needed if this script is NOT opened from the Sheet (standalone script):
// paste the ID from the sheet URL  docs.google.com/spreadsheets/d/<ID>/edit
const SPREADSHEET_ID = '';
// Optional: an address to notify on every new enquiry. Leave '' to disable.
const NOTIFY_EMAIL = '';

const HEADERS = ['Timestamp', 'Name', 'Email', 'Company', 'Requirement', 'Description', 'Status', 'Notes'];
const LIMITS = { name: 120, email: 254, company: 200, requirement: 120, description: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function doPost(e) {
  let p;
  try {
    p = readParams_(e);
  } catch (err) {
    return json_({ ok: false, success: false, message: 'Unreadable request' });
  }

  // Honeypot: bots fill every field; people never see this one. Pretend success.
  if (p.hp) return json_({ ok: true, success: true });

  const clean = (v, max) => String(v || '').trim().slice(0, max);
  const data = {
    name: clean(p.name, LIMITS.name),
    email: clean(p.email, LIMITS.email),
    company: clean(p.company, LIMITS.company),
    // The website sends `service` / `message`; also accept these names.
    requirement: clean(p.requirement || p.service, LIMITS.requirement),
    description: clean(p.description || p.message, LIMITS.description),
  };

  if (!data.name || !data.description || !EMAIL_RE.test(data.email)) {
    return json_({ ok: false, success: false, message: 'Missing or invalid fields' });
  }

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // serialise concurrent submissions
    getSheet_().appendRow([
      new Date(),            // Timestamp
      safe_(data.name),      // Name
      safe_(data.email),     // Email
      safe_(data.company),   // Company
      safe_(data.requirement), // Requirement
      safe_(data.description), // Description
      'New',                 // Status
      '',                    // Notes
    ]);
  } catch (err) {
    console.error(err);
    return json_({ ok: false, success: false, message: 'Could not save the enquiry' });
  } finally {
    lock.releaseLock();
  }

  if (NOTIFY_EMAIL) {
    try {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: data.email,
        subject: 'New Orchestware enquiry: ' + data.name,
        body: [
          'Name: ' + data.name,
          'Email: ' + data.email,
          'Company: ' + data.company,
          'Requirement: ' + data.requirement,
          '',
          data.description,
        ].join('\n'),
      });
    } catch (err) {
      console.error('Notification failed', err); // the row is already saved
    }
  }

  return json_({ ok: true, success: true, message: 'Enquiry saved' });
}

/** Health check: open the /exec URL in a browser to see {"ok":true,...}. */
function doGet() {
  return json_({ ok: true, success: true, service: 'orchestware-contact' });
}

/** Read form-encoded parameters, or a JSON body if one was sent. */
function readParams_(e) {
  if (!e) return {};
  const body = e.postData && e.postData.contents;
  const type = (e.postData && e.postData.type) || '';
  const looksJson = body && /^\s*\{/.test(body);
  if (body && (type.indexOf('json') !== -1 || looksJson)) {
    return JSON.parse(body);
  }
  // application/x-www-form-urlencoded: Apps Script has already decoded it.
  return e.parameter || {};
}

function getSheet_() {
  const ss = SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('No spreadsheet: set SPREADSHEET_ID or open the script from the Sheet');
  let sheet = SHEET_NAME ? ss.getSheetByName(SHEET_NAME) : ss.getSheets()[0];
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

/** Stop spreadsheet formula injection (values starting with = + - @). */
function safe_(v) {
  v = String(v || '');
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

/** Run once from the editor to grant permissions and check the sheet. */
function setup() {
  console.log('Writing to tab: ' + getSheet_().getName());
}
