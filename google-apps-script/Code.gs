/**
 * Orchestware: contact form backend (Google Apps Script web app).
 *
 * Receives enquiries from the website and appends them to the "Enquiries"
 * tab of the Google Sheet this script is bound to.
 *
 * Deploy: Extensions → Apps Script (from inside the Sheet) → paste this file →
 * Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone.
 * Copy the /exec URL into src/config/siteConfig.js → contactFormEndpoint.
 * Full steps: README.md → "Google Sheets contact form".
 *
 * Nothing secret is needed on the website: the script runs as you, so only
 * this script (not the visitor or the website) can write to your Sheet.
 */

const SHEET_NAME = 'Enquiries';
const HEADERS = [
  'Timestamp',
  'Name',
  'Business email',
  'Company / website',
  'Requirement category',
  'Project description',
  'Submitted at (visitor clock)',
  'Page',
];
// Optional: an address to notify on every new enquiry. Leave '' to disable.
const NOTIFY_EMAIL = '';

const LIMITS = { name: 120, email: 254, company: 200, service: 120, message: 5000, page: 500 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Honeypot: bots fill every field; people never see this one. Pretend success.
  if (p.hp) return json_({ ok: true });

  const clean = (k) => String(p[k] || '').trim().slice(0, LIMITS[k] || 500);
  const data = {
    name: clean('name'),
    email: clean('email'),
    company: clean('company'),
    service: clean('service'),
    message: clean('message'),
    submittedAt: String(p.submittedAt || '').slice(0, 40),
    page: clean('page'),
  };

  if (!data.name || !data.message || !EMAIL_RE.test(data.email)) {
    return json_({ ok: false, error: 'invalid' });
  }

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // serialise concurrent submissions
    const sheet = getSheet_();
    sheet.appendRow([
      new Date(),
      safe_(data.name),
      safe_(data.email),
      safe_(data.company),
      safe_(data.service),
      safe_(data.message),
      safe_(data.submittedAt),
      safe_(data.page),
    ]);
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'storage' });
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
          'Company / website: ' + data.company,
          'Requirement: ' + data.service,
          '',
          data.message,
        ].join('\n'),
      });
    } catch (err) {
      console.error('Notification failed', err); // the row is already saved
    }
  }

  return json_({ ok: true });
}

/** Health check: open the /exec URL in a browser to see {"ok":true,...}. */
function doGet() {
  return json_({ ok: true, service: 'orchestware-contact' });
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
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

/** Run once from the editor to create the sheet and grant permissions. */
function setup() {
  getSheet_();
}
