/**
 * Sanrakshan '26 visitor passes
 * - doPost: sign-up from the website pop-up -> pass number, row in "Sign-ups", pass email with entry QR.
 * - sendReminders: Fri 11 Dec 2026, 10:00 IST -> reminder with the same pass number and QR.
 * - doGet ?a=checkin: used by the desk check-in page (checkin.html) -> row in "Attendance".
 * Secrets (QR signing key, desk PIN) live in Project Settings > Script properties, not in this file.
 */
const SHEET_NAME = 'Sign-ups';
const ATT_NAME = 'Attendance';
const SUM_NAME = 'Summary';
const TZ = 'Asia/Kolkata';
const FROM_NAME = "Sanrakshan '26 | IIM Lucknow";
const PASS_SUBJECT = "Your Visitor Pass: Sanrakshan '26 | 12–13 Dec, IIM Lucknow Noida";
const REMINDER_SUBJECT = "Tomorrow: Sanrakshan '26 at IIM Lucknow, Noida";
const SITE = 'https://sanrakshaniiml.in/';
const EVENT_DAYS = { '2026-12-12': 'Day 1', '2026-12-13': 'Day 2' };
const PASS_HTML = "<!DOCTYPE html>\n<html><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Sanrakshan '26 Visitor Pass</title></head>\n<body style=\"margin:0;padding:0;background:#efe9df;\">\n<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"background:#efe9df;\">\n<tr><td align=\"center\" style=\"padding:32px 12px;\">\n<table role=\"presentation\" width=\"600\" cellpadding=\"0\" cellspacing=\"0\" style=\"width:100%;max-width:600px;font-family:Helvetica,Arial,sans-serif;\">\n\n  <tr><td style=\"padding:0 6px 22px 6px;\">\n    <p style=\"margin:0;font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:1.25;color:#0f172a;\">Your free visitor pass is here.</p>\n    <p style=\"margin:10px 0 0 0;font-size:15px;line-height:1.6;color:#475569;\">Thank you for signing up. We'd love to have you at Sanrakshan &#8217;26: two days of panel discussions, keynotes, competitions and a startup exhibition at IIM Lucknow&#8217;s Noida campus.</p>\n  </td></tr>\n\n  <!-- TICKET -->\n  <tr><td>\n  <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"border-radius:20px;overflow:hidden;box-shadow:0 18px 40px -18px rgba(15,23,42,.45);\">\n    <!-- top: dark -->\n    <tr><td style=\"background:#020617;background-image:linear-gradient(135deg,#020617 0%,#062a24 100%);padding:28px 30px 30px 30px;\">\n      <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\"><tr>\n        <td valign=\"middle\">\n          <img src=\"https://sanrakshaniiml.in/images/email/logo-iiml.png\" height=\"44\" alt=\"IIM Lucknow\" style=\"display:inline-block;height:44px;border-radius:6px;vertical-align:middle;\">\n          <img src=\"https://sanrakshaniiml.in/images/email/logo-event.png\" height=\"44\" alt=\"Sanrakshan\" style=\"display:inline-block;height:44px;margin-left:10px;border-radius:6px;vertical-align:middle;\">\n        </td>\n        <td align=\"right\" valign=\"middle\">\n          <span style=\"display:inline-block;border:1px solid #34d399;color:#6ee7b7;font-size:11px;font-weight:bold;letter-spacing:3px;padding:7px 12px;border-radius:999px;\">VISITOR PASS</span>\n        </td>\n      </tr></table>\n      <p style=\"margin:26px 0 0 0;font-family:Georgia,'Times New Roman',serif;font-size:44px;line-height:1.05;color:#ffffff;\">Sanrakshan <span style=\"color:#34d399;\">&#8217;26</span></p>\n      <p style=\"margin:10px 0 0 0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:19px;color:#a7f3d0;\">Green Intelligence for Tomorrow</p>\n      <p style=\"margin:8px 0 0 0;font-size:13px;letter-spacing:.5px;color:#94a3b8;\">IIM Lucknow&#8217;s Annual Business Sustainability Conclave</p>\n    </td></tr>\n\n    <!-- perforation -->\n    <tr><td style=\"background:#ffffff;\">\n      <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\"><tr>\n        <td width=\"14\" style=\"width:14px;height:28px;background:#efe9df;border-radius:0 14px 14px 0;\"></td>\n        <td style=\"border-top:2px dashed #cbd5e1;font-size:0;line-height:0;\">&nbsp;</td>\n        <td width=\"14\" style=\"width:14px;height:28px;background:#efe9df;border-radius:14px 0 0 14px;\"></td>\n      </tr></table>\n    </td></tr>\n\n    <!-- bottom: details -->\n    <tr><td style=\"background:#ffffff;padding:6px 30px 30px 30px;\">\n      <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\">\n        <tr>\n          <td width=\"50%\" valign=\"top\" style=\"padding:0 12px 20px 0;\">\n            <p style=\"margin:0;font-size:11px;font-weight:bold;letter-spacing:2px;color:#94a3b8;\">DATES</p>\n            <p style=\"margin:6px 0 0 0;font-size:16px;font-weight:bold;color:#0f172a;line-height:1.4;\">Sat 12 &amp; Sun 13<br>December 2026</p>\n          </td>\n          <td width=\"50%\" valign=\"top\" style=\"padding:0 0 20px 12px;\">\n            <p style=\"margin:0;font-size:11px;font-weight:bold;letter-spacing:2px;color:#94a3b8;\">VENUE</p>\n            <p style=\"margin:6px 0 0 0;font-size:16px;font-weight:bold;color:#0f172a;line-height:1.4;\">IIM Lucknow, Noida Campus</p>\n            <p style=\"margin:2px 0 0 0;font-size:13px;color:#64748b;\">B-1, Sector 62, Noida</p>\n          </td>\n        </tr>\n        <tr>\n          <td width=\"50%\" valign=\"top\" style=\"padding:0 12px 0 0;\">\n            <p style=\"margin:0;font-size:11px;font-weight:bold;letter-spacing:2px;color:#94a3b8;\">ENTRY</p>\n            <p style=\"margin:6px 0 0 0;font-size:16px;font-weight:bold;color:#047857;\">Free &middot; Open to all</p>\n          </td>\n          <td width=\"50%\" valign=\"top\" style=\"padding:0 0 0 12px;\">\n            <p style=\"margin:0;font-size:11px;font-weight:bold;letter-spacing:2px;color:#94a3b8;\">PASS NO.</p>\n            <p style=\"margin:6px 0 0 0;font-family:'Courier New',Courier,monospace;font-size:20px;font-weight:bold;letter-spacing:2px;color:#0f172a;\">{{PASS}}</p>\n          </td>\n        </tr>\n      </table>\n      {{HOLDER}}\n      <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"margin-top:24px;background:#f6f3ee;border-radius:16px;\"><tr>\n        <td width=\"170\" valign=\"middle\" style=\"padding:16px 0 16px 16px;width:170px;\">\n          <img src=\"cid:qr\" width=\"154\" height=\"154\" alt=\"Entry QR for {{PASS}}\" style=\"display:block;width:154px;height:154px;border-radius:8px;background:#ffffff;\">\n        </td>\n        <td valign=\"middle\" style=\"padding:16px 18px 16px 16px;\">\n          <p style=\"margin:0;font-size:11px;font-weight:bold;letter-spacing:2px;color:#047857;\">YOUR ENTRY QR</p>\n          <p style=\"margin:8px 0 0 0;font-size:15px;font-weight:bold;line-height:1.4;color:#0f172a;\">Show this at the registration desk.</p>\n          <p style=\"margin:6px 0 0 0;font-size:13px;line-height:1.55;color:#64748b;\">The same QR works on both days. Keep this email handy on your phone; a screenshot works too.</p>\n        </td>\n      </tr></table>\n      <table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" style=\"margin-top:26px;\"><tr>\n        <td style=\"border-radius:999px;background:#059669;\"><a href=\"https://sanrakshaniiml.in/#schedule\" style=\"display:inline-block;white-space:nowrap;padding:13px 22px;font-size:14px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:999px;\">View schedule &rarr;</a></td>\n        <td style=\"width:10px;\"></td>\n        <td style=\"border-radius:999px;border:1.5px solid #cbd5e1;\"><a href=\"https://maps.google.com/?q=IIM+Lucknow+Noida+Campus+B-1+Sector+62+Noida\" style=\"display:inline-block;white-space:nowrap;padding:12px 20px;font-size:14px;font-weight:bold;color:#0f172a;text-decoration:none;border-radius:999px;\">Get directions</a></td>\n      </tr></table>\n    </td></tr>\n  </table>\n  </td></tr>\n\n  <tr><td style=\"padding:22px 6px 0 6px;font-size:13px;line-height:1.6;color:#64748b;\">\n    The full schedule, speakers and any updates are always on <a href=\"https://sanrakshaniiml.in/\" style=\"color:#047857;font-weight:bold;text-decoration:none;\">our website</a>.<br>\n    Questions? Write to <a href=\"mailto:sanrakshan@iiml.ac.in\" style=\"color:#047857;text-decoration:none;\">sanrakshan@iiml.ac.in</a>\n  </td></tr>\n  <tr><td style=\"padding:18px 6px 0 6px;font-size:11px;color:#94a3b8;\">You're receiving this because you asked for a Sanrakshan &#8217;26 visitor pass on our website.</td></tr>\n\n</table>\n</td></tr></table>\n</body></html>";
const REMINDER_HTML = "<!DOCTYPE html>\n<html><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Sanrakshan '26 Visitor Pass</title></head>\n<body style=\"margin:0;padding:0;background:#efe9df;\">\n<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"background:#efe9df;\">\n<tr><td align=\"center\" style=\"padding:32px 12px;\">\n<table role=\"presentation\" width=\"600\" cellpadding=\"0\" cellspacing=\"0\" style=\"width:100%;max-width:600px;font-family:Helvetica,Arial,sans-serif;\">\n\n  <tr><td style=\"padding:0 6px 22px 6px;\">\n    <p style=\"margin:0;font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:1.25;color:#0f172a;\">See you tomorrow.</p>\n    <p style=\"margin:10px 0 0 0;font-size:15px;line-height:1.6;color:#475569;\">Sanrakshan &#8217;26 begins tomorrow, Saturday 12 December, at IIM Lucknow&#8217;s Noida campus. Your pass and entry QR are below. Check the website for the latest schedule before you head out.</p>\n  </td></tr>\n\n  <!-- TICKET -->\n  <tr><td>\n  <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"border-radius:20px;overflow:hidden;box-shadow:0 18px 40px -18px rgba(15,23,42,.45);\">\n    <!-- top: dark -->\n    <tr><td style=\"background:#020617;background-image:linear-gradient(135deg,#020617 0%,#062a24 100%);padding:28px 30px 30px 30px;\">\n      <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\"><tr>\n        <td valign=\"middle\">\n          <img src=\"https://sanrakshaniiml.in/images/email/logo-iiml.png\" height=\"44\" alt=\"IIM Lucknow\" style=\"display:inline-block;height:44px;border-radius:6px;vertical-align:middle;\">\n          <img src=\"https://sanrakshaniiml.in/images/email/logo-event.png\" height=\"44\" alt=\"Sanrakshan\" style=\"display:inline-block;height:44px;margin-left:10px;border-radius:6px;vertical-align:middle;\">\n        </td>\n        <td align=\"right\" valign=\"middle\">\n          <span style=\"display:inline-block;border:1px solid #34d399;color:#6ee7b7;font-size:11px;font-weight:bold;letter-spacing:3px;padding:7px 12px;border-radius:999px;\">VISITOR PASS</span>\n        </td>\n      </tr></table>\n      <p style=\"margin:26px 0 0 0;font-family:Georgia,'Times New Roman',serif;font-size:44px;line-height:1.05;color:#ffffff;\">Sanrakshan <span style=\"color:#34d399;\">&#8217;26</span></p>\n      <p style=\"margin:10px 0 0 0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:19px;color:#a7f3d0;\">Green Intelligence for Tomorrow</p>\n      <p style=\"margin:8px 0 0 0;font-size:13px;letter-spacing:.5px;color:#94a3b8;\">IIM Lucknow&#8217;s Annual Business Sustainability Conclave</p>\n    </td></tr>\n\n    <!-- perforation -->\n    <tr><td style=\"background:#ffffff;\">\n      <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\"><tr>\n        <td width=\"14\" style=\"width:14px;height:28px;background:#efe9df;border-radius:0 14px 14px 0;\"></td>\n        <td style=\"border-top:2px dashed #cbd5e1;font-size:0;line-height:0;\">&nbsp;</td>\n        <td width=\"14\" style=\"width:14px;height:28px;background:#efe9df;border-radius:14px 0 0 14px;\"></td>\n      </tr></table>\n    </td></tr>\n\n    <!-- bottom: details -->\n    <tr><td style=\"background:#ffffff;padding:6px 30px 30px 30px;\">\n      <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\">\n        <tr>\n          <td width=\"50%\" valign=\"top\" style=\"padding:0 12px 20px 0;\">\n            <p style=\"margin:0;font-size:11px;font-weight:bold;letter-spacing:2px;color:#94a3b8;\">DATES</p>\n            <p style=\"margin:6px 0 0 0;font-size:16px;font-weight:bold;color:#0f172a;line-height:1.4;\">Sat 12 &amp; Sun 13<br>December 2026</p>\n          </td>\n          <td width=\"50%\" valign=\"top\" style=\"padding:0 0 20px 12px;\">\n            <p style=\"margin:0;font-size:11px;font-weight:bold;letter-spacing:2px;color:#94a3b8;\">VENUE</p>\n            <p style=\"margin:6px 0 0 0;font-size:16px;font-weight:bold;color:#0f172a;line-height:1.4;\">IIM Lucknow, Noida Campus</p>\n            <p style=\"margin:2px 0 0 0;font-size:13px;color:#64748b;\">B-1, Sector 62, Noida</p>\n          </td>\n        </tr>\n        <tr>\n          <td width=\"50%\" valign=\"top\" style=\"padding:0 12px 0 0;\">\n            <p style=\"margin:0;font-size:11px;font-weight:bold;letter-spacing:2px;color:#94a3b8;\">ENTRY</p>\n            <p style=\"margin:6px 0 0 0;font-size:16px;font-weight:bold;color:#047857;\">Free &middot; Open to all</p>\n          </td>\n          <td width=\"50%\" valign=\"top\" style=\"padding:0 0 0 12px;\">\n            <p style=\"margin:0;font-size:11px;font-weight:bold;letter-spacing:2px;color:#94a3b8;\">PASS NO.</p>\n            <p style=\"margin:6px 0 0 0;font-family:'Courier New',Courier,monospace;font-size:20px;font-weight:bold;letter-spacing:2px;color:#0f172a;\">{{PASS}}</p>\n          </td>\n        </tr>\n      </table>\n      {{HOLDER}}\n      <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"margin-top:24px;background:#f6f3ee;border-radius:16px;\"><tr>\n        <td width=\"170\" valign=\"middle\" style=\"padding:16px 0 16px 16px;width:170px;\">\n          <img src=\"cid:qr\" width=\"154\" height=\"154\" alt=\"Entry QR for {{PASS}}\" style=\"display:block;width:154px;height:154px;border-radius:8px;background:#ffffff;\">\n        </td>\n        <td valign=\"middle\" style=\"padding:16px 18px 16px 16px;\">\n          <p style=\"margin:0;font-size:11px;font-weight:bold;letter-spacing:2px;color:#047857;\">YOUR ENTRY QR</p>\n          <p style=\"margin:8px 0 0 0;font-size:15px;font-weight:bold;line-height:1.4;color:#0f172a;\">Show this at the registration desk.</p>\n          <p style=\"margin:6px 0 0 0;font-size:13px;line-height:1.55;color:#64748b;\">The same QR works on both days. Keep this email handy on your phone; a screenshot works too.</p>\n        </td>\n      </tr></table>\n      <table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" style=\"margin-top:26px;\"><tr>\n        <td style=\"border-radius:999px;background:#059669;\"><a href=\"https://sanrakshaniiml.in/#schedule\" style=\"display:inline-block;white-space:nowrap;padding:13px 22px;font-size:14px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:999px;\">View schedule &rarr;</a></td>\n        <td style=\"width:10px;\"></td>\n        <td style=\"border-radius:999px;border:1.5px solid #cbd5e1;\"><a href=\"https://maps.google.com/?q=IIM+Lucknow+Noida+Campus+B-1+Sector+62+Noida\" style=\"display:inline-block;white-space:nowrap;padding:12px 20px;font-size:14px;font-weight:bold;color:#0f172a;text-decoration:none;border-radius:999px;\">Get directions</a></td>\n      </tr></table>\n    </td></tr>\n  </table>\n  </td></tr>\n\n  <tr><td style=\"padding:22px 6px 0 6px;font-size:13px;line-height:1.6;color:#64748b;\">\n    The full schedule, speakers and any updates are always on <a href=\"https://sanrakshaniiml.in/\" style=\"color:#047857;font-weight:bold;text-decoration:none;\">our website</a>.<br>\n    Questions? Write to <a href=\"mailto:sanrakshan@iiml.ac.in\" style=\"color:#047857;text-decoration:none;\">sanrakshan@iiml.ac.in</a>\n  </td></tr>\n  <tr><td style=\"padding:18px 6px 0 6px;font-size:11px;color:#94a3b8;\">You're receiving this because you asked for a Sanrakshan &#8217;26 visitor pass on our website.</td></tr>\n\n</table>\n</td></tr></table>\n</body></html>";
const HOLDER_HTML = "<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"margin-top:20px;border-top:1px solid #eef2f7;\"><tr><td style=\"padding-top:16px;\">\n            <p style=\"margin:0;font-size:11px;font-weight:bold;letter-spacing:2px;color:#94a3b8;\">ISSUED TO</p>\n            <p style=\"margin:6px 0 0 0;font-size:16px;font-weight:bold;color:#0f172a;\">{{NAME}}</p>\n          </td></tr></table>";

const HEAD = ['Signed up at', 'Email', 'Pass no.', 'Pass sent at', 'Reminder sent at', 'Signed up from',
  'Student / Professional', 'Full name', 'College / Organisation'];
const ATT_HEAD = ['Scanned at', 'Date', 'Day', 'Pass no.', 'Full name', 'Student / Professional',
  'College / Organisation', 'Email', 'How'];

/* ---------- sheets ---------- */
function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.setFrozenRows(1); }
  if (sh.getLastColumn() < HEAD.length || sh.getRange(1, 1).getValue() !== HEAD[0]) {
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
  }
  return sh;
}

function getAtt_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ATT_NAME);
  if (!sh) {
    sh = ss.insertSheet(ATT_NAME);
    sh.getRange(1, 1, 1, ATT_HEAD.length).setValues([ATT_HEAD]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.getRange('B:B').setNumberFormat('@');
    makeSummary_();
  }
  return sh;
}

function makeSummary_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss.getSheetByName(SUM_NAME)) return;
  const s = ss.insertSheet(SUM_NAME);
  const A = "'" + ATT_NAME + "'!", S = "'" + SHEET_NAME + "'!";
  const both = 'IFERROR(ROWS(FILTER(UNIQUE(FILTER(' + A + 'D2:D,' + A + 'C2:C="Day 1")),COUNTIFS(' + A + 'D2:D,UNIQUE(FILTER(' + A + 'D2:D,' + A + 'C2:C="Day 1")),' + A + 'C2:C,"Day 2")>0)),0)';
  s.getRange('A1:D1').setValues([['', 'Day 1 (Sat 12 Dec)', 'Day 2 (Sun 13 Dec)', 'Total']]).setFontWeight('bold');
  s.getRange('A2:A7').setValues([['Registered'], ['Checked in'], ['  Students'], ['  Professionals'], ['Show-up rate'], ['Came on both days']]);
  s.getRange('D2').setFormula('=COUNTA(' + S + 'B2:B)');
  [['B', 'Day 1'], ['C', 'Day 2']].forEach(([c, d]) => {
    s.getRange(c + '3').setFormula('=COUNTIF(' + A + 'C2:C,"' + d + '")');
    s.getRange(c + '4').setFormula('=COUNTIFS(' + A + 'C2:C,"' + d + '",' + A + 'F2:F,"Student")');
    s.getRange(c + '5').setFormula('=COUNTIFS(' + A + 'C2:C,"' + d + '",' + A + 'F2:F,"Professional")');
    s.getRange(c + '6').setFormula('=IFERROR(' + c + '3/$D$2,0)').setNumberFormat('0%');
  });
  s.getRange('D7').setFormula('=' + both);
  s.getRange('A1:A7').setFontWeight('bold');
  s.setColumnWidth(1, 170); s.setColumnWidths(2, 3, 150);
}

/* ---------- secrets ---------- */
function prop_(k) { return PropertiesService.getScriptProperties().getProperty(k); }
function secret_() {
  let s = prop_('QR_SECRET');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); PropertiesService.getScriptProperties().setProperty('QR_SECRET', s); }
  return s;
}
function sig_(passNo) {
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(passNo, secret_())).replace(/[^A-Za-z0-9]/g, '').slice(0, 10);
}
function qrText_(passNo) { return passNo + '.' + sig_(passNo); }

/* ---------- sign-up ---------- */
function clean_(v, n) { return String(v || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, n || 120); }

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const p = (e && e.parameter) || {};
    const email = clean_(p.email, 200).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return out_('invalid');
    let type = clean_(p.type, 20); if (type !== 'Student' && type !== 'Professional') type = '';
    const name = clean_(p.name, 100), org = clean_(p.org, 150);
    const sh = getSheet_();
    const rows = sh.getDataRange().getValues();
    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][1]).toLowerCase() === email) {      // already signed up: keep the SAME pass number
        const r = i + 1;
        if (type) sh.getRange(r, 7).setValue(type);           // fill in / update any details they gave this time
        if (name) sh.getRange(r, 8).setValue(name);
        if (org) sh.getRange(r, 9).setValue(org);
        if (canSend_()) { sendPass_(email, rows[i][2], name || rows[i][7]); sh.getRange(r, 4).setValue(new Date()); }
        return out_('exists');
      }
    }
    let top = 100;                                            // next number = highest issued + 1 (first = SAN26-0101),
    rows.forEach(r => { const m = /^SAN26-(\d+)$/.exec(r[2]); if (m) top = Math.max(top, +m[1]); });   // so deleted rows never cause repeats
    const passNo = 'SAN26-' + String(top + 1).padStart(4, '0');
    sh.appendRow([new Date(), email, passNo, '', '', clean_(p.page, 200), type, name, org]);
    const row = sh.getLastRow();
    if (canSend_()) {
      sendPass_(email, passNo, name);
      sh.getRange(row, 4).setValue(new Date());
    } else {
      scheduleRetry_();          // daily limit reached: the pass goes out automatically within the hour after it resets
    }
    return out_('ok');
  } finally {
    lock.releaseLock();
  }
}

function out_(msg) { return ContentService.createTextOutput(msg).setMimeType(ContentService.MimeType.TEXT); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ---------- emails ---------- */
function esc_(s) { return String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

function plain_(passNo, reminder) {
  return (reminder ? "See you tomorrow at Sanrakshan '26!\n\n" : "Your free visitor pass for Sanrakshan '26 is here.\n\n") +
    'Pass no.: ' + passNo + '\nDates: Sat 12 & Sun 13 December 2026\nVenue: IIM Lucknow, Noida Campus, B-1, Sector 62, Noida\nEntry: Free, open to all\n' +
    'Show the QR code in this email at the registration desk on either day.\n\nSchedule: ' + SITE + '#schedule';
}

function mail_(email, passNo, name, reminder) {
  const html = (reminder ? REMINDER_HTML : PASS_HTML)
    .split('{{PASS}}').join(passNo)
    .split('{{HOLDER}}').join(name ? HOLDER_HTML.split('{{NAME}}').join(esc_(name)) : '');
  const qr = Utilities.newBlob(qrPng_(qrText_(passNo)), 'image/png', passNo + '.png');
  MailApp.sendEmail({ to: email, subject: reminder ? REMINDER_SUBJECT : PASS_SUBJECT, name: FROM_NAME,
    htmlBody: html, body: plain_(passNo, reminder), inlineImages: { qr: qr } });
}
function sendPass_(email, passNo, name) { mail_(email, passNo, name, false); }

/**
 * Daily email limit for this account (Workspace): 1,500 from scripts, 2,000 overall.
 * The script always leaves RESERVE emails unused for the team's own mail.
 */
const RESERVE = 100;
const REMIND_AT = new Date('2026-12-11T10:00:00+05:30');

function canSend_() { return MailApp.getRemainingDailyQuota() > RESERVE; }

function scheduleRetry_() {
  const has = ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'sendPending');
  if (!has) ScriptApp.newTrigger('sendPending').timeBased().after(60 * 60 * 1000).create();
}

/** Runs at the reminder time (trigger), and hourly whenever something is waiting on the daily limit. */
function sendReminders() { sendPending(); }

function sendPending() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'sendPending').forEach(t => ScriptApp.deleteTrigger(t));
  const sh = getSheet_();
  const rows = sh.getDataRange().getValues();
  const now = new Date(), reminderDue = now >= REMIND_AT;
  for (let i = 1; i < rows.length; i++) {
    const [signedUp, email, passNo, passSent, remSent, , , name] = rows[i];
    if (!email) continue;
    if (!passSent && now - new Date(signedUp) > 10 * 60 * 1000) {      // passes held back by the limit
      if (!canSend_()) return scheduleRetry_();
      sendPass_(email, passNo, name);
      sh.getRange(i + 1, 4).setValue(new Date());
    }
    if (reminderDue && !remSent) {                                      // day-before reminder, same pass number + QR
      if (!canSend_()) return scheduleRetry_();
      mail_(email, passNo, name, true);
      sh.getRange(i + 1, 5).setValue(new Date());
    }
  }
}

/* ---------- desk check-in ---------- */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!p.a) return out_("Sanrakshan '26 pass service is running.");
  if (p.a === 'live') return json_(live_());   // public live board: names and colleges only, never emails
  const pin = prop_('DESK_PIN');
  if (!pin || String(p.pin || '') !== pin) return json_({ ok: false, status: 'pin' });
  if (p.a === 'ping') return json_({ ok: true, status: 'pin-ok', today: todayCount_() });
  if (p.a === 'checkin') {
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    const at = Number(p.at);       // scans saved offline at the desk carry their real scan time
    const when = at && Math.abs(Date.now() - at) < 2 * 864e5 ? new Date(at) : new Date();
    try { return json_(checkin_(String(p.code || '').trim(), when)); } finally { lock.releaseLock(); }
  }
  return json_({ ok: false, status: 'bad' });
}

function findRow_(col, val) {
  const rows = getSheet_().getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) if (String(rows[i][col]).toLowerCase() === val.toLowerCase()) return rows[i];
  return null;
}

function todayCount_() {
  const date = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
  const sh = getAtt_();
  const last = sh.getLastRow();
  if (last < 2) return 0;
  return sh.getRange(2, 2, last - 1, 1).getDisplayValues().filter(r => r[0] === date).length;
}

function checkin_(code, now) {
  let row = null, how = 'QR';
  const m = code.match(/^(SAN26-\d{4})\.([A-Za-z0-9]{10})$/i);
  if (m) {
    const passNo = m[1].toUpperCase();
    if (sig_(passNo) !== m[2]) return { ok: false, status: 'fake' };
    row = findRow_(2, passNo);
  } else if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(code)) {
    row = findRow_(1, code); how = 'Typed email';                     // desk fallback if a phone screen won't scan
  } else {
    return { ok: false, status: 'unreadable' };
  }
  if (!row) return { ok: false, status: 'notfound' };
  const date = Utilities.formatDate(now, TZ, 'yyyy-MM-dd');
  const day = EVENT_DAYS[date] || 'Test';
  const person = { pass: row[2], name: row[7] || '', type: row[6] || '', org: row[8] || '', email: row[1] };
  const att = getAtt_();
  const last = att.getLastRow();
  if (last > 1) {
    const prev = att.getRange(2, 1, last - 1, 4).getDisplayValues();
    for (let i = prev.length - 1; i >= 0; i--) {
      if (prev[i][3] === person.pass && prev[i][1] === date) {
        return Object.assign({ ok: true, status: 'repeat', day: day, first: prev[i][0].slice(-8) }, person);
      }
    }
  }
  att.appendRow([Utilities.formatDate(now, TZ, 'dd MMM yyyy, HH:mm:ss'), date, day, person.pass, person.name,
    person.type, person.org, person.email, how]);
  return Object.assign({ ok: true, status: 'in', day: day, time: Utilities.formatDate(now, TZ, 'HH:mm'), today: todayCount_() }, person);
}

/* ---------- public live board (sanrakshaniiml.in/live) ---------- */
function live_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('live');
  if (hit) return JSON.parse(hit);
  const att = getAtt_();
  const last = att.getLastRow();
  const rows = last > 1 ? att.getRange(2, 1, last - 1, 7).getDisplayValues() : [];
  const people = [];
  rows.forEach(r => {
    if (!/^Day/.test(r[2])) return;                       // skip test scans
    people.push({ t: r[0].slice(-8, -3), d: r[2], p: r[3], n: r[4], k: r[5], o: r[6] });
  });
  const su = getSheet_();
  const sl = su.getLastRow();
  const regs = [];
  if (sl > 1) su.getRange(2, 1, sl - 1, 9).getValues().forEach(r => {
    if (!r[1] || /\+qrtest@/i.test(r[1]) || !(r[0] instanceof Date)) return;
    regs.push({ t: Utilities.formatDate(r[0], TZ, 'HH:mm'), d: Utilities.formatDate(r[0], TZ, 'yyyy-MM-dd'),
                n: String(r[7] || ''), k: String(r[6] || ''), o: String(r[8] || '') });
  });
  const out = { ok: true, at: Utilities.formatDate(new Date(), TZ, 'dd MMM yyyy, HH:mm:ss'), passes: regs.length, people: people, regs: regs };
  try { cache.put('live', JSON.stringify(out), 20); } catch (e) {}
  return out;
}

/* ---------- one-time setup (run from the editor) ---------- */
function setupReminderTrigger() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'sendReminders').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('sendReminders').timeBased().at(REMIND_AT).create();
  getSheet_(); getAtt_(); secret_();
}

/** Optional: send yourself a test pass (doesn't touch the sheet). */
function sendTestPass() {
  sendPass_(Session.getActiveUser().getEmail(), 'SAN26-TEST', 'Test Visitor');
}

/* ---------- QR code as a PNG (no outside services) ---------- */
function qrPng_(text) {
  const qr = qrcode(0, 'M'); qr.addData(text); qr.make();
  const n = qr.getModuleCount(), q = 4, sc = 8, size = (n + 2 * q) * sc, rowBytes = Math.ceil(size / 8);
  const raw = [];
  for (let y = 0; y < size; y++) {
    raw.push(0);
    const my = Math.floor(y / sc) - q;
    for (let bx = 0; bx < rowBytes; bx++) {
      let b = 0;
      for (let k = 0; k < 8; k++) {
        const x = bx * 8 + k, mx = Math.floor(x / sc) - q;
        const dark = x < size && my >= 0 && my < n && mx >= 0 && mx < n && qr.isDark(my, mx);
        b = (b << 1) | (dark ? 0 : 1);
      }
      raw.push(b);
    }
  }
  const z = [0x78, 0x01];
  for (let i = 0; i < raw.length; i += 65535) {
    const blk = raw.slice(i, i + 65535), len = blk.length, last = i + 65535 >= raw.length ? 1 : 0;
    z.push(last, len & 255, len >> 8, ~len & 255, (~len >> 8) & 255);
    for (let j = 0; j < len; j++) z.push(blk[j]);
  }
  let a = 1, b2 = 0;
  for (let i = 0; i < raw.length; i++) { a = (a + raw[i]) % 65521; b2 = (b2 + a) % 65521; }
  z.push(b2 >> 8, b2 & 255, a >> 8, a & 255);
  const u32 = v => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255];
  const chunk = (type, data) => {
    const td = type.split('').map(c => c.charCodeAt(0)).concat(data);
    return u32(data.length).concat(td, u32(crc_(td)));
  };
  const png = [137, 80, 78, 71, 13, 10, 26, 10]
    .concat(chunk('IHDR', u32(size).concat(u32(size), [1, 0, 0, 0, 0])), chunk('IDAT', z), chunk('IEND', []));
  return png.map(v => (v > 127 ? v - 256 : v));
}
let CRC_T_;
function crc_(bytes) {
  if (!CRC_T_) { CRC_T_ = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; CRC_T_[n] = c >>> 0; } }
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_T_[(c ^ bytes[i]) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/* qrcode-generator 1.4.4, (c) Kazuhiko Arase, MIT licence: https://github.com/kazuhikoarase/qrcode-generator */
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1})},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}(function(){return qrcode});
