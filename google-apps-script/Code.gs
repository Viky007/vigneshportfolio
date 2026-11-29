/**
 * Vignesh P – Client Enquiries | Google Apps Script Web App Backend
 *
 * Target Google Sheet Name: "Vignesh P – Client Enquiries"
 * Columns:
 *   1. Submission Date
 *   2. Full Name
 *   3. Company Name
 *   4. Email
 *   5. Phone
 *   6. Selected Service
 *   7. Project Description
 *   8. Budget
 *   9. Timeline
 *  10. Contact Preference
 *  11. Enquiry Status (default: "New")
 *  12. Preferred Analytics Tool
 */

const SHEET_TAB_NAME = "Enquiries";
const EXPECTED_HEADERS = [
  "Submission Date",
  "Full Name",
  "Company Name",
  "Email",
  "Phone",
  "Selected Service",
  "Project Description",
  "Budget",
  "Timeline",
  "Contact Preference",
  "Enquiry Status",
  "Preferred Analytics Tool",
];

/**
 * Health-check endpoint so visiting the Web App URL in a browser confirms
 * the deployment is live without exposing any stored enquiry data.
 */
function doGet() {
  return createJsonResponse({
    status: "success",
    message: "Vignesh P Client Enquiries endpoint is active.",
  });
}

/**
 * Handles POST submissions from the website enquiry form.
 * Supports JSON payloads sent as `text/plain;charset=utf-8` (CORS-simple)
 * or `application/json`.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    // Wait up to 15 seconds to serialize concurrent writes cleanly
    lock.waitLock(15000);

    const payload = parseRequestPayload(e);

    // Honeypot check: silently accept without writing spam rows
    if (payload.website && String(payload.website).trim() !== "") {
      return createJsonResponse({
        status: "success",
        message: "Enquiry received.",
      });
    }

    // Server-side validation
    const validationError = validatePayload(payload);
    if (validationError) {
      return createJsonResponse({
        status: "error",
        message: validationError,
      });
    }

    const sheet = getOrCreateEnquiriesSheet();

    const submissionDate = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone() || "Asia/Kolkata",
      "yyyy-MM-dd HH:mm:ss"
    );

    const rowValues = [
      submissionDate,
      sanitizeCellValue(payload.fullName, 120),
      sanitizeCellValue(payload.companyName || "-", 150),
      sanitizeCellValue(payload.email, 160),
      sanitizeCellValue(payload.phone, 30),
      sanitizeCellValue(payload.selectedService, 120),
      sanitizeCellValue(payload.projectDescription, 3000),
      sanitizeCellValue(payload.budget || "Let's Discuss", 60),
      sanitizeCellValue(payload.timeline || "Flexible", 60),
      sanitizeCellValue(payload.contactPreference || "WhatsApp", 40),
      "New",
      sanitizeCellValue(payload.preferredAnalyticsTool || "-", 80),
    ];

    // Append row strictly at the bottom (never overwrites existing enquiries)
    const nextRow = sheet.getLastRow() + 1;
    const range = sheet.getRange(nextRow, 1, 1, rowValues.length);
    // Force plain-text number format on user-supplied columns to neutralize formulas
    range.setNumberFormat("@");
    range.setValues([rowValues]);

    // Flush immediately so we only report success after Google Sheets persists the row
    SpreadsheetApp.flush();

    return createJsonResponse({
      status: "success",
      message: "Your enquiry has been saved successfully.",
      rowNumber: nextRow,
    });
  } catch (err) {
    return createJsonResponse({
      status: "error",
      message:
        "Failed to save enquiry: " +
        (err && err.message ? err.message : "Unknown server error"),
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_ignored) {
      // Lock was not held
    }
  }
}

/**
 * Parses incoming JSON or form parameters safely.
 */
function parseRequestPayload(e) {
  if (!e) {
    throw new Error("Empty request payload.");
  }

  if (e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_jsonErr) {
      if (e.parameter && Object.keys(e.parameter).length > 0) {
        return e.parameter;
      }
      throw new Error("Invalid JSON request body.");
    }
  }

  if (e.parameter && Object.keys(e.parameter).length > 0) {
    return e.parameter;
  }

  throw new Error("No enquiry data received.");
}

/**
 * Validates required fields and formats on the server side.
 */
function validatePayload(payload) {
  const fullName = String(payload.fullName || "").trim();
  const email = String(payload.email || "").trim();
  const phone = String(payload.phone || "").trim();
  const selectedService = String(payload.selectedService || "").trim();
  const projectDescription = String(payload.projectDescription || "").trim();

  if (fullName.length < 2 || fullName.length > 120) {
    return "Full Name is required (2–120 characters).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email) || email.length > 160) {
    return "A valid Email Address is required.";
  }

  const digitsOnly = phone.replace(/\D/g, "");
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    return "A valid WhatsApp or Phone Number (7–15 digits) is required.";
  }

  if (!selectedService) {
    return "Please select a service.";
  }

  if (projectDescription.length < 15 || projectDescription.length > 3000) {
    return "Project Description must be between 15 and 3000 characters.";
  }

  return null;
}

/**
 * Prevents spreadsheet formula injection (=, +, -, @, tab, CR)
 * and trims text to a safe maximum length.
 */
function sanitizeCellValue(rawValue, maxLength) {
  const str = String(rawValue === undefined || rawValue === null ? "" : rawValue)
    .trim()
    .slice(0, maxLength);

  if (!str) return "";

  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }

  return str;
}

/**
 * Resolves the active bound spreadsheet (or an optional SPREADSHEET_ID stored
 * in Script Properties), ensures the "Enquiries" tab exists, and initializes
 * or upgrades the header row with any newly added columns.
 */
function getOrCreateEnquiriesSheet() {
  const scriptProps = PropertiesService.getScriptProperties();
  const configuredId = scriptProps.getProperty("SPREADSHEET_ID");

  const ss = configuredId
    ? SpreadsheetApp.openById(configuredId)
    : SpreadsheetApp.getActiveSpreadsheet();

  if (!ss) {
    throw new Error(
      "Could not access target spreadsheet. Create this script inside the 'Vignesh P – Client Enquiries' Google Sheet or set SPREADSHEET_ID in Script Properties."
    );
  }

  let sheet = ss.getSheetByName(SHEET_TAB_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_TAB_NAME);
  }

  if (sheet.getLastRow() === 0) {
    const headerRange = sheet.getRange(1, 1, 1, EXPECTED_HEADERS.length);
    headerRange.setValues([EXPECTED_HEADERS]);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#0F172A");
    headerRange.setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
  } else if (sheet.getLastColumn() < EXPECTED_HEADERS.length) {
    // Seamlessly add any new header columns (e.g. "Preferred Analytics Tool")
    const startCol = sheet.getLastColumn() + 1;
    const missingHeaders = EXPECTED_HEADERS.slice(startCol - 1);
    const addRange = sheet.getRange(1, startCol, 1, missingHeaders.length);
    addRange.setValues([missingHeaders]);
    addRange.setFontWeight("bold");
    addRange.setBackground("#0F172A");
    addRange.setFontColor("#FFFFFF");
  }

  return sheet;
}

/**
 * Helper to create a JSON response from Apps Script.
 */
function createJsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
