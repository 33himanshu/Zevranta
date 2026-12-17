/**
 * Zevranta Technologies — Recruitment Form & Google Sheets Automation
 *
 * Builds a streamlined 16-question Candidate Registration Form across 3 short
 * sections (ready for a manual `Upload Resume (PDF)` File Upload question),
 * links it to a formatted Google Sheet ("Candidate Pipeline" + "Dashboard"),
 * and installs triggers for automated candidate screening.
 *
 * - First-time setup: run `setupRecruitmentWorkflow()`
 * - Add the prior-platforms question to existing form & update sheet: run `addPriorPlatformsQuestion()`
 * - Refresh sheet tabs/formulas only (keeps Form untouched): run `refreshSheetPipeline()`
 */

const CONFIG = {
  COMPANY_NAME: 'Zevranta Technologies',
  ID_PREFIX: 'ZVT',
  FORM_TITLE: 'Zevranta Technologies — Candidate Registration Form',
  FORM_DESCRIPTION:
    'Apply to join Zevranta Technologies (AI Data Evaluation, Annotation & Research Workforce). Please provide accurate details below.',
  SPREADSHEET_NAME: 'Zevranta Technologies — Candidate Registrations',

  // Existing IDs for surgical updates
  EXISTING_FORM_ID: '1p3TKkAIHGwNWnhN8qIY9-MCQcT6pknqf-QPcdJllb48',
  EXISTING_SPREADSHEET_ID: '1w1LAOHB1NkIcT3psQzT8CYyOl9CwcQNE8lwOCjFvpro',

  // Form settings (Email is collected via Question 3 only)
  COLLECT_EMAIL: false,
  LIMIT_ONE_RESPONSE: true, // Requires respondent Google sign-in; set false for open access
  SHOW_PROGRESS_BAR: true,

  // Screening rules
  MIN_AGE: 18,
  MAX_AGE: 99,

  // Email automation (disabled by default until you are ready)
  SEND_CANDIDATE_ACK_EMAIL: false,
  NOTIFY_HR_EMAIL: '', // e.g. 'hr@zevrantatech.com'

  CONFIRMATION_MESSAGE:
    'Thank you for registering your interest with Zevranta Technologies!\n\n' +
    'Your details have been successfully submitted. Our team will review your information and contact you if your profile matches our current or upcoming work opportunities.\n\n' +
    'We appreciate your interest in working with us.',
};

const SHEET_NAMES = {
  PIPELINE: 'Candidate Pipeline',
  DASHBOARD: 'Dashboard',
};

const REVIEW_STATUSES = [
  'New',
  'Under Screening',
  'Shortlisted',
  'Referral Shared',
  'Registration In Progress',
  'Platform Verification In Progress',
  'Verification Completed',
  'Assessment In Progress',
  'Assessment Submitted',
  'Qualification Completed',
  'Project Ready',
  'Inactive',
];

const TITLES = {
  FULL_NAME: '1. Full Name',
  MOBILE: '2. Mobile Number (WhatsApp preferred)',
  EMAIL: '3. Email Address',
  CITY_STATE: '4. Current City & State',
  AGE: '5. Age',
  QUALIFICATION: '6. Highest Educational Qualification',
  CURRENT_STATUS: '7. Are you currently studying or working?',
  SKILLS: '8. What skills do you have?',
  EXPERIENCE: '9. Experience with online projects or remote AI/data work',
  PRIOR_PLATFORMS:
    'Have you worked on any data annotation or AI evaluation projects independently or through a platform? If yes, please name them.',
  LANGUAGES: '10. Which languages can you communicate in?',
  DAILY_HOURS: '11. How many hours can you work daily?',
  START_WHEN: '12. When can you start?',
  COMPUTER: '13. Do you have access to a laptop or desktop?',
  INTERNET: '14. Do you have a stable internet connection?',
  BANK_ACCOUNT: '15. Do you have a bank account in your own name?',
  RESUME_UPLOAD: 'Upload Resume (PDF)',
  DECLARATION: '16. Declaration',
};

const PIPELINE_HEADERS = [
  'Candidate ID',
  'Submitted At',
  'Full Name',
  'Mobile (WhatsApp)',
  'Email Address',
  'City & State',
  'Age',
  'Qualification',
  'Current Status',
  'Skills',
  'Experience',
  'Prior Platforms / Projects',
  'Languages',
  'Daily Hours',
  'Start Availability',
  'Computer Access',
  'Stable Internet',
  'Own Bank Account',
  'Resume (PDF)',
  'Auto-Screening',
  'Pipeline Status',
  'Assigned Coordinator',
  'Coordinator Notes',
];

/**
 * First-time setup: creates a brand-new Google Form & Google Sheet for
 * Zevranta Technologies, links them, and installs triggers.
 */
function setupRecruitmentWorkflow() {
  const ss = SpreadsheetApp.create(CONFIG.SPREADSHEET_NAME);
  const form = FormApp.create(CONFIG.FORM_TITLE);

  configureFormSettings_(form);
  buildFormQuestions_(form);

  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();

  const responseSheet = getLinkedResponseSheet_(ss);
  formatResponseSheet_(responseSheet);
  removeDefaultBlankSheet_(ss, responseSheet);

  const pipelineSheet = setupPipelineSheet_(ss, true);
  setupDashboardSheet_(ss);

  orderSheets_(ss, pipelineSheet);
  saveResourceIds_(form.getId(), ss.getId());
  installTriggers_(ss);

  return logSummary_(form, ss);
}

/**
 * Updates only Candidate Pipeline & Dashboard on the saved Google Sheet,
 * leaving any manual Google Form edits (such as File Upload) untouched.
 */
function refreshSheetPipeline() {
  const ss = getTargetSpreadsheet_();
  const pipelineSheet = setupPipelineSheet_(ss, true);
  setupDashboardSheet_(ss);
  orderSheets_(ss, pipelineSheet);
  backfillExistingResponses();
  Logger.log(`Refreshed ${SHEET_NAMES.PIPELINE} and ${SHEET_NAMES.DASHBOARD}.`);
}

/**
 * Surgically inserts the Prior Platforms / Projects question right after Q9
 * on the existing Google Form (preserving manual File Upload items), then
 * refreshes Candidate Pipeline & Dashboard.
 */
function addPriorPlatformsQuestion() {
  const props = PropertiesService.getScriptProperties();
  const formId = props.getProperty('FORM_ID') || CONFIG.EXISTING_FORM_ID;
  const form = FormApp.openById(formId);
  const items = form.getItems();

  const alreadyExists = items.some((it) => it.getTitle() === TITLES.PRIOR_PLATFORMS);
  if (!alreadyExists) {
    const newItem = form
      .addParagraphTextItem()
      .setTitle(TITLES.PRIOR_PLATFORMS)
      .setHelpText(
        'Example: Outlier, Scale AI, Remotasks, Zencastr, Appen, TELUS, or independent/client projects (enter "No" if none).'
      )
      .setRequired(true);

    const expItem = form.getItems().find((it) => it.getTitle() === TITLES.EXPERIENCE);
    if (expItem) {
      form.moveItem(newItem.getIndex(), expItem.getIndex() + 1);
    }
  }

  refreshSheetPipeline();
  Logger.log('Prior Platforms / Projects question added and sheet refreshed.');
}

/**
 * Trigger handler for every new Google Form submission.
 * @param {GoogleAppsScript.Events.SheetsOnFormSubmit} e
 */
function onCandidateFormSubmit(e) {
  if (!e || !e.range) return;

  const ss = e.range.getSheet().getParent();
  const pipelineSheet = ss.getSheetByName(SHEET_NAMES.PIPELINE) || setupPipelineSheet_(ss, false);
  const namedValues = e.namedValues || {};

  const record = extractCandidateRecord_(namedValues);
  appendCandidateToPipeline_(pipelineSheet, record);

  if (CONFIG.SEND_CANDIDATE_ACK_EMAIL && record.email) {
    sendCandidateAckEmail_(record);
  }
  if (CONFIG.NOTIFY_HR_EMAIL) {
    sendHrNotificationEmail_(record, ss.getUrl());
  }
}

/**
 * Installable onOpen trigger to add a management menu in the Google Sheet.
 */
function onSpreadsheetOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu(CONFIG.COMPANY_NAME)
      .addItem('Sync Missing Form Responses', 'backfillExistingResponses')
      .addItem('Show Form & Sheet Links', 'showSavedLinksDialog')
      .addToUi();
  } catch (err) {
    Logger.log('Menu initialization skipped: ' + err.message);
  }
}

/**
 * Backfills any responses from the linked Form Responses sheet that are not
 * yet present in Candidate Pipeline (matched by Timestamp + Email + Full Name).
 */
function backfillExistingResponses() {
  const ss = getTargetSpreadsheet_();
  const responseSheets = getLinkedResponseSheets_(ss);
  const pipelineSheet = ss.getSheetByName(SHEET_NAMES.PIPELINE) || setupPipelineSheet_(ss, false);

  const existingKeys = getExistingPipelineKeys_(pipelineSheet);
  let added = 0;

  responseSheets.forEach((responseSheet) => {
    const data = responseSheet.getDataRange().getValues();
    if (data.length <= 1) return;

    const headers = data[0];
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const namedValues = {};
      headers.forEach((h, idx) => {
        namedValues[String(h)] = [row[idx] !== undefined && row[idx] !== null ? String(row[idx]) : ''];
      });

      const record = extractCandidateRecord_(namedValues);
      const key = buildDedupeKey_(record.timestamp, record.email, record.fullName);
      if (existingKeys.has(key)) continue;

      appendCandidateToPipeline_(pipelineSheet, record);
      existingKeys.add(key);
      added++;
    }
  });

  Logger.log(`Backfilled ${added} response(s) into ${SHEET_NAMES.PIPELINE}.`);
  return added;
}

/**
 * Displays saved Form & Spreadsheet URLs inside the Google Sheet UI.
 */
function showSavedLinksDialog() {
  const props = PropertiesService.getScriptProperties();
  const formId = props.getProperty('FORM_ID');
  const ssId = props.getProperty('SPREADSHEET_ID');

  const form = formId ? FormApp.openById(formId) : null;
  const ss = ssId ? SpreadsheetApp.openById(ssId) : null;

  const message = [
    form ? `Published Form: ${form.getPublishedUrl()}` : 'Published Form: (not found)',
    form ? `Edit Form: ${form.getEditUrl()}` : '',
    ss ? `Google Sheet: ${ss.getUrl()}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  SpreadsheetApp.getUi().alert(`${CONFIG.COMPANY_NAME} — Links`, message, SpreadsheetApp.getUi().ButtonSet.OK);
}

// ---------------------------------------------------------------------------
// Form Construction (3 Sections, 16 Questions)
// ---------------------------------------------------------------------------

function configureFormSettings_(form) {
  form
    .setTitle(CONFIG.FORM_TITLE)
    .setDescription(CONFIG.FORM_DESCRIPTION)
    .setCollectEmail(CONFIG.COLLECT_EMAIL)
    .setLimitOneResponsePerUser(CONFIG.LIMIT_ONE_RESPONSE)
    .setProgressBar(CONFIG.SHOW_PROGRESS_BAR)
    .setConfirmationMessage(CONFIG.CONFIRMATION_MESSAGE);
}

function buildFormQuestions_(form) {
  const mobileValidation = FormApp.createTextValidation()
    .requireTextMatchesPattern('^[+]?[0-9 \\-()]{10,15}$')
    .setHelpText('Please enter a valid 10–15 digit mobile / WhatsApp number.')
    .build();

  const emailValidation = FormApp.createTextValidation()
    .requireTextIsEmail()
    .setHelpText('Please enter a valid email address.')
    .build();

  const ageValidation = FormApp.createTextValidation()
    .requireNumberBetween(CONFIG.MIN_AGE, CONFIG.MAX_AGE)
    .setHelpText(`Please enter a valid age between ${CONFIG.MIN_AGE} and ${CONFIG.MAX_AGE}.`)
    .build();

  // Section 1 — Personal & Background (on Page 1)
  form.addSectionHeaderItem().setTitle('Section 1 — Personal & Background');

  form.addTextItem().setTitle(TITLES.FULL_NAME).setRequired(true);
  form.addTextItem().setTitle(TITLES.MOBILE).setValidation(mobileValidation).setRequired(true);
  form.addTextItem().setTitle(TITLES.EMAIL).setValidation(emailValidation).setRequired(true);
  form.addTextItem().setTitle(TITLES.CITY_STATE).setHelpText('Example: Mumbai, Maharashtra').setRequired(true);
  form.addTextItem().setTitle(TITLES.AGE).setValidation(ageValidation).setRequired(true);

  form
    .addMultipleChoiceItem()
    .setTitle(TITLES.QUALIFICATION)
    .setChoiceValues([
      '10th Pass',
      '12th Pass',
      'Diploma',
      'Undergraduate',
      'Graduate',
      'Postgraduate',
    ])
    .showOtherOption(true)
    .setRequired(true);

  form
    .addMultipleChoiceItem()
    .setTitle(TITLES.CURRENT_STATUS)
    .setChoiceValues(['Student', 'Employed', 'Self-employed', 'Unemployed'])
    .showOtherOption(true)
    .setRequired(true);

  // Section 2 — Skills & Availability
  form.addPageBreakItem().setTitle('Section 2 — Skills & Availability');

  form
    .addCheckboxItem()
    .setTitle(TITLES.SKILLS)
    .setHelpText('Select all that apply.')
    .setChoiceValues([
      'Data Entry',
      'Data Annotation & Labelling',
      'AI/ML Evaluation',
      'Content Writing',
      'Research & Analysis',
      'Image/Video Evaluation',
      'Audio Recording & Transcription',
      'Software Development',
      'Communication',
    ])
    .showOtherOption(true)
    .setRequired(true);

  form
    .addMultipleChoiceItem()
    .setTitle(TITLES.EXPERIENCE)
    .setChoiceValues([
      'No previous experience',
      'Less than 3 months',
      '3–6 months',
      '6–12 months',
      '1–2 years',
      'More than 2 years',
    ])
    .setRequired(true);

  form
    .addParagraphTextItem()
    .setTitle(TITLES.PRIOR_PLATFORMS)
    .setHelpText(
      'Example: Outlier, Scale AI, Remotasks, Zencastr, Appen, TELUS, or independent/client projects (enter "No" if none).'
    )
    .setRequired(true);

  form
    .addCheckboxItem()
    .setTitle(TITLES.LANGUAGES)
    .setChoiceValues(['Hindi', 'English', 'Hinglish', 'Bengali', 'Tamil', 'Telugu', 'Marathi'])
    .showOtherOption(true)
    .setRequired(true);

  form
    .addMultipleChoiceItem()
    .setTitle(TITLES.DAILY_HOURS)
    .setChoiceValues(['1–2 hours', '3–4 hours', '5–6 hours', '7–8 hours', 'More than 8 hours'])
    .setRequired(true);

  form
    .addMultipleChoiceItem()
    .setTitle(TITLES.START_WHEN)
    .setChoiceValues(['Immediately', 'Within 7 days', 'Within 15 days', 'Within 30 days'])
    .setRequired(true);

  // Section 3 — Equipment & Declaration
  form.addPageBreakItem().setTitle('Section 3 — Equipment & Declaration');

  form
    .addMultipleChoiceItem()
    .setTitle(TITLES.COMPUTER)
    .setChoiceValues(['Laptop', 'Desktop', 'Both', 'No'])
    .setRequired(true);

  form
    .addMultipleChoiceItem()
    .setTitle(TITLES.INTERNET)
    .setChoiceValues(['Yes', 'No'])
    .setRequired(true);

  form
    .addMultipleChoiceItem()
    .setTitle(TITLES.BANK_ACCOUNT)
    .setChoiceValues(['Yes', 'No'])
    .setRequired(true);

  form
    .addCheckboxItem()
    .setTitle(TITLES.DECLARATION)
    .setChoiceValues([
      `I confirm that the information provided above is accurate to the best of my knowledge, and I consent to being contacted by ${CONFIG.COMPANY_NAME} regarding work opportunities.`,
    ])
    .setRequired(true);
}

// ---------------------------------------------------------------------------
// Spreadsheet Setup & Formatting
// ---------------------------------------------------------------------------

function getLinkedResponseSheets_(ss) {
  const linked = ss.getSheets().filter((s) => s.getFormUrl() !== null);
  return linked.length ? linked : [ss.getSheets()[0]];
}

function getLinkedResponseSheet_(ss) {
  return getLinkedResponseSheets_(ss)[0];
}

function removeDefaultBlankSheet_(ss, responseSheet) {
  ss.getSheets().forEach((s) => {
    if (
      s.getSheetId() !== responseSheet.getSheetId() &&
      s.getName() === 'Sheet1' &&
      s.getLastRow() === 0
    ) {
      ss.deleteSheet(s);
    }
  });
}

function formatResponseSheet_(sheet) {
  const lastCol = Math.max(sheet.getLastColumn(), 1);
  sheet.setFrozenRows(1);
  sheet
    .getRange(1, 1, 1, lastCol)
    .setFontWeight('bold')
    .setBackground('#1e293b')
    .setFontColor('#ffffff')
    .setWrap(true);
}

function setupPipelineSheet_(ss, resetColumns) {
  let sheet = ss.getSheetByName(SHEET_NAMES.PIPELINE);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAMES.PIPELINE);
  } else if (resetColumns) {
    sheet.clear();
  }

  const requiredCols = PIPELINE_HEADERS.length;
  const currentCols = sheet.getMaxColumns();
  if (currentCols < requiredCols) {
    sheet.insertColumnsAfter(currentCols, requiredCols - currentCols);
  }

  const headerRange = sheet.getRange(1, 1, 1, requiredCols);
  headerRange.setValues([PIPELINE_HEADERS]);
  headerRange
    .setFontWeight('bold')
    .setBackground('#0f172a')
    .setFontColor('#ffffff')
    .setVerticalAlignment('middle')
    .setWrap(true);

  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(3);
  sheet.setRowHeight(1, 36);
  SpreadsheetApp.flush();

  const widths = [
    115, 150, 180, 150, 220, 170, 70, 150, 130, 260, 150, 260, 200, 120, 140, 130,
    120, 140, 220, 190, 180, 160, 240,
  ];
  const maxCols = sheet.getMaxColumns();
  widths.forEach((w, idx) => {
    if (idx + 1 <= maxCols) {
      sheet.setColumnWidth(idx + 1, w);
    }
  });

  const dataRowCount = Math.max(sheet.getMaxRows() - 1, 1);

  // Pipeline Status dropdown validation in column U (col 21)
  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(REVIEW_STATUSES, true)
    .setAllowInvalid(false)
    .build();
  const statusRange = sheet.getRange(2, 21, dataRowCount, 1);
  const screeningRange = sheet.getRange(2, 20, dataRowCount, 1);
  statusRange.setDataValidation(statusRule);

  // Conditional formatting for Auto-Screening (S) & Pipeline Status (T)
  const rules = [
    buildExactTextRule_(screeningRange, 'Ready for Review', '#dcfce7', '#166534'),
    buildContainsTextRule_(screeningRange, 'Needs Check', '#fef9c3', '#854d0e'),
    buildExactTextRule_(statusRange, 'New', '#e0f2fe', '#075985'),
    buildExactTextRule_(statusRange, 'Under Screening', '#f1f5f9', '#334155'),
    buildExactTextRule_(statusRange, 'Shortlisted', '#ede9fe', '#5b21b6'),
    buildExactTextRule_(statusRange, 'Referral Shared', '#dbeafe', '#1e40af'),
    buildExactTextRule_(statusRange, 'Registration In Progress', '#fef3c7', '#92400e'),
    buildExactTextRule_(statusRange, 'Platform Verification In Progress', '#fef9c3', '#854d0e'),
    buildExactTextRule_(statusRange, 'Verification Completed', '#d1fae5', '#065f46'),
    buildExactTextRule_(statusRange, 'Assessment In Progress', '#ffedd5', '#9a3412'),
    buildExactTextRule_(statusRange, 'Assessment Submitted', '#e0e7ff', '#3730a3'),
    buildExactTextRule_(statusRange, 'Qualification Completed', '#ccfbf1', '#115e59'),
    buildExactTextRule_(statusRange, 'Project Ready', '#dcfce7', '#166534'),
    buildExactTextRule_(statusRange, 'Inactive', '#fee2e2', '#991b1b'),
  ];
  sheet.setConditionalFormatRules(rules);

  return sheet;
}

function setupDashboardSheet_(ss) {
  let dash = ss.getSheetByName(SHEET_NAMES.DASHBOARD);
  if (!dash) {
    dash = ss.insertSheet(SHEET_NAMES.DASHBOARD);
  }
  dash.clear();

  const p = `'${SHEET_NAMES.PIPELINE}'`;

  const rows = [
    [`${CONFIG.COMPANY_NAME} — Recruitment Dashboard`, '', '', ''],
    ['Generated automatically from Candidate Pipeline (SOP-ZVT-ZEN-001 v2.0)', '', '', ''],
    ['', '', '', ''],
    ['Pipeline Overview', 'Count', 'Availability Breakdown', 'Count'],
    ['Total Applicants', `=COUNTA(${p}!A2:A)`, 'Start: Immediately', `=COUNTIF(${p}!O2:O, "Immediately")`],
    ['Ready for Review (Auto-Screened)', `=COUNTIF(${p}!T2:T, "Ready for Review")`, 'Start: Within 7 days', `=COUNTIF(${p}!O2:O, "Within 7 days")`],
    ['Needs Check (Auto-Screened)', `=COUNTIF(${p}!T2:T, "Needs Check*")`, 'Start: Within 15 days', `=COUNTIF(${p}!O2:O, "Within 15 days")`],
    ['', '', 'Start: Within 30 days', `=COUNTIF(${p}!O2:O, "Within 30 days")`],
    ['Internal Pipeline Status (SOP v2.0)', 'Count', 'Daily Hours Breakdown', 'Count'],
    ['New', `=COUNTIF(${p}!U2:U, "New")`, '1–2 hours', `=COUNTIF(${p}!N2:N, "1–2 hours")`],
    ['Under Screening', `=COUNTIF(${p}!U2:U, "Under Screening")`, '3–4 hours', `=COUNTIF(${p}!N2:N, "3–4 hours")`],
    ['Shortlisted', `=COUNTIF(${p}!U2:U, "Shortlisted")`, '5–6 hours', `=COUNTIF(${p}!N2:N, "5–6 hours")`],
    ['Referral Shared', `=COUNTIF(${p}!U2:U, "Referral Shared")`, '7–8 hours', `=COUNTIF(${p}!N2:N, "7–8 hours")`],
    ['Registration In Progress', `=COUNTIF(${p}!U2:U, "Registration In Progress")`, 'More than 8 hours', `=COUNTIF(${p}!N2:N, "More than 8 hours")`],
    ['Platform Verification In Progress', `=COUNTIF(${p}!U2:U, "Platform Verification In Progress")`, '', ''],
    ['Verification Completed', `=COUNTIF(${p}!U2:U, "Verification Completed")`, '', ''],
    ['Assessment In Progress', `=COUNTIF(${p}!U2:U, "Assessment In Progress")`, '', ''],
    ['Assessment Submitted', `=COUNTIF(${p}!U2:U, "Assessment Submitted")`, '', ''],
    ['Qualification Completed', `=COUNTIF(${p}!U2:U, "Qualification Completed")`, '', ''],
    ['Project Ready', `=COUNTIF(${p}!U2:U, "Project Ready")`, '', ''],
    ['Inactive', `=COUNTIF(${p}!U2:U, "Inactive")`, '', ''],
  ];

  dash.getRange(1, 1, rows.length, 4).setValues(rows);

  dash.getRange('A1:D1').merge().setFontSize(15).setFontWeight('bold').setBackground('#0f172a').setFontColor('#ffffff');
  dash.getRange('A2:D2').merge().setFontStyle('italic').setBackground('#e2e8f0').setFontColor('#334155');
  dash.getRange('A4:D4').setFontWeight('bold').setBackground('#1e293b').setFontColor('#ffffff');
  dash.getRange('A9:D9').setFontWeight('bold').setBackground('#1e293b').setFontColor('#ffffff');
  dash.getRange('B5:B21').setHorizontalAlignment('center').setFontWeight('bold');
  dash.getRange('D5:D14').setHorizontalAlignment('center').setFontWeight('bold');

  dash.setColumnWidth(1, 280);
  dash.setColumnWidth(2, 110);
  dash.setColumnWidth(3, 250);
  dash.setColumnWidth(4, 110);
  dash.setRowHeight(1, 34);

  return dash;
}

function orderSheets_(ss, pipelineSheet) {
  ss.setActiveSheet(ss.getSheetByName(SHEET_NAMES.DASHBOARD));
  ss.moveActiveSheet(1);
  ss.setActiveSheet(pipelineSheet);
  ss.moveActiveSheet(2);
}

function buildExactTextRule_(range, text, bg, fg) {
  return SpreadsheetApp.newConditionalFormatRule()
    .whenTextEqualTo(text)
    .setBackground(bg)
    .setFontColor(fg)
    .setRanges([range])
    .build();
}

function buildContainsTextRule_(range, text, bg, fg) {
  return SpreadsheetApp.newConditionalFormatRule()
    .whenTextContains(text)
    .setBackground(bg)
    .setFontColor(fg)
    .setRanges([range])
    .build();
}

// ---------------------------------------------------------------------------
// Data Extraction, Auto-Screening & Notifications
// ---------------------------------------------------------------------------

function getAnswer_(namedValues, title, fallbackTitle) {
  const val = namedValues[title] || (fallbackTitle ? namedValues[fallbackTitle] : null);
  if (!val || !val.length) return '';
  return String(val[0] || '').trim();
}

function extractCandidateRecord_(namedValues) {
  const timestamp = getAnswer_(namedValues, 'Timestamp') || new Date().toISOString();

  // Support both Zevranta Form headers and legacy Vertex Data Solutions Form headers
  const legacyCity = getAnswer_(namedValues, '4. Current City');
  const legacyState = getAnswer_(namedValues, '5. State');
  const legacyCityState = [legacyCity, legacyState].filter(Boolean).join(', ');

  const legacyPrevOnline = getAnswer_(namedValues, '11. Do you have previous experience with online projects or remote assignments?');
  const legacyPrevDesc = getAnswer_(namedValues, '12. Describe your previous work experience.');
  const legacyExpectedComp = getAnswer_(namedValues, '24. What is your expected monthly compensation?');

  const priorPlatforms =
    getAnswer_(namedValues, TITLES.PRIOR_PLATFORMS) ||
    legacyPrevDesc ||
    (legacyPrevOnline ? `${legacyPrevOnline} (via Vertex form)` : '');

  const legacyNotesParts = [];
  if (legacyCity || legacyExpectedComp || legacyPrevOnline) {
    legacyNotesParts.push('From Vertex form');
    if (legacyExpectedComp) legacyNotesParts.push(`Exp comp: ${legacyExpectedComp}`);
  }

  const record = {
    timestamp,
    fullName: getAnswer_(namedValues, TITLES.FULL_NAME),
    mobile: getAnswer_(namedValues, TITLES.MOBILE),
    email: getAnswer_(namedValues, TITLES.EMAIL, 'Email Address') || getAnswer_(namedValues, 'Email address'),
    cityState: getAnswer_(namedValues, TITLES.CITY_STATE) || legacyCityState,
    age: getAnswer_(namedValues, TITLES.AGE, '6. Age'),
    qualification: getAnswer_(namedValues, TITLES.QUALIFICATION, '7. Highest Educational Qualification'),
    currentStatus: getAnswer_(namedValues, TITLES.CURRENT_STATUS, '9. Are you currently studying or working?'),
    skills: getAnswer_(namedValues, TITLES.SKILLS, '10. What skills do you have?'),
    experience: getAnswer_(namedValues, TITLES.EXPERIENCE, '13. How long have you been working in this field?'),
    priorPlatforms,
    languages: getAnswer_(namedValues, TITLES.LANGUAGES, '14. Which languages can you communicate in?'),
    dailyHours: getAnswer_(namedValues, TITLES.DAILY_HOURS, '15. How many hours can you work daily?'),
    startWhen: getAnswer_(namedValues, TITLES.START_WHEN, '18. When can you start?'),
    computer: getAnswer_(namedValues, TITLES.COMPUTER, '19. Do you have access to a laptop or desktop?'),
    internet: getAnswer_(namedValues, TITLES.INTERNET, '21. Do you have a stable internet connection?'),
    bankAccount: getAnswer_(namedValues, TITLES.BANK_ACCOUNT, '28. Do you have a bank account in your own name?'),
    resume: getAnswer_(namedValues, TITLES.RESUME_UPLOAD),
    coordinatorNotes: legacyNotesParts.join(' | '),
  };

  record.autoScreening = evaluateScreening_(record);
  return record;
}

function evaluateScreening_(record) {
  const issues = [];
  const ageNum = Number(record.age);

  if (!ageNum || ageNum < CONFIG.MIN_AGE) {
    issues.push(`Age < ${CONFIG.MIN_AGE}`);
  }
  if (record.computer === 'No' || !record.computer) {
    issues.push('No Laptop/Desktop');
  }
  if (record.internet !== 'Yes') {
    issues.push('No Stable Internet');
  }
  if (record.bankAccount !== 'Yes') {
    issues.push('No Own Bank Account');
  }

  return issues.length === 0 ? 'Ready for Review' : `Needs Check (${issues.join(', ')})`;
}

function appendCandidateToPipeline_(pipelineSheet, record) {
  const nextSeq = Math.max(pipelineSheet.getLastRow(), 1);
  const candidateId = `${CONFIG.ID_PREFIX}-${String(nextSeq).padStart(4, '0')}`;

  const row = [
    candidateId,
    record.timestamp,
    record.fullName,
    record.mobile,
    record.email,
    record.cityState,
    record.age,
    record.qualification,
    record.currentStatus,
    record.skills,
    record.experience,
    record.priorPlatforms,
    record.languages,
    record.dailyHours,
    record.startWhen,
    record.computer,
    record.internet,
    record.bankAccount,
    record.resume,
    record.autoScreening,
    'New',
    '',
    record.coordinatorNotes || '',
  ];

  pipelineSheet.appendRow(row);
}

function getExistingPipelineKeys_(pipelineSheet) {
  const keys = new Set();
  const lastRow = pipelineSheet.getLastRow();
  if (lastRow <= 1) return keys;

  const data = pipelineSheet.getRange(2, 2, lastRow - 1, 4).getValues();
  data.forEach(([ts, fullName, , email]) => {
    keys.add(buildDedupeKey_(ts, email, fullName));
  });
  return keys;
}

function buildDedupeKey_(timestamp, email, fullName) {
  const parsedTime = timestamp instanceof Date ? timestamp.getTime() : Date.parse(String(timestamp));
  const tsKey = Number.isNaN(parsedTime) ? String(timestamp).trim() : String(parsedTime);
  return `${tsKey}|${String(email).trim().toLowerCase()}|${String(fullName).trim().toLowerCase()}`;
}

function sendCandidateAckEmail_(record) {
  const subject = `${CONFIG.COMPANY_NAME} — Registration Received`;
  const body = `Hi ${record.fullName || 'Candidate'},\n\n${CONFIG.CONFIRMATION_MESSAGE}\n\nBest regards,\n${CONFIG.COMPANY_NAME} Recruitment Team`;
  MailApp.sendEmail(record.email, subject, body);
}

function sendHrNotificationEmail_(record, sheetUrl) {
  const subject = `[New Candidate] ${record.fullName} — ${record.autoScreening}`;
  const body = [
    `New candidate registration received for ${CONFIG.COMPANY_NAME}:`,
    '',
    `Name: ${record.fullName}`,
    `Email: ${record.email}`,
    `Mobile (WhatsApp): ${record.mobile}`,
    `Location: ${record.cityState}`,
    `Skills: ${record.skills}`,
    `Availability: ${record.dailyHours} (${record.startWhen})`,
    `Auto-Screening: ${record.autoScreening}`,
    '',
    `View Candidate Pipeline: ${sheetUrl}`,
  ].join('\n');

  MailApp.sendEmail(CONFIG.NOTIFY_HR_EMAIL, subject, body);
}

// ---------------------------------------------------------------------------
// Triggers, Logging & Script Properties
// ---------------------------------------------------------------------------

function saveResourceIds_(formId, ssId) {
  PropertiesService.getScriptProperties().setProperties({
    FORM_ID: formId,
    SPREADSHEET_ID: ssId,
  });
}

function getTargetSpreadsheet_() {
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;

  const ssId =
    PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID') ||
    CONFIG.EXISTING_SPREADSHEET_ID;
  if (!ssId) {
    throw new Error('Spreadsheet ID not found. Run setupRecruitmentWorkflow() first.');
  }
  return SpreadsheetApp.openById(ssId);
}

function installTriggers_(ss) {
  const targetId = ss.getId();
  ScriptApp.getProjectTriggers().forEach((trigger) => {
    const fn = trigger.getHandlerFunction();
    if (fn === 'onCandidateFormSubmit' || fn === 'onSpreadsheetOpen') {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  ScriptApp.newTrigger('onCandidateFormSubmit').forSpreadsheet(targetId).onFormSubmit().create();
  ScriptApp.newTrigger('onSpreadsheetOpen').forSpreadsheet(targetId).onOpen().create();
}

function logSummary_(form, ss) {
  const summary = [
    `=== ${CONFIG.COMPANY_NAME} Setup Complete ===`,
    `Form Published URL : ${form.getPublishedUrl()}`,
    `Form Edit URL      : ${form.getEditUrl()}`,
    `Spreadsheet URL    : ${ss.getUrl()}`,
  ].join('\n');

  Logger.log(summary);
  console.log(summary);

  return {
    formId: form.getId(),
    formPublishedUrl: form.getPublishedUrl(),
    formEditUrl: form.getEditUrl(),
    spreadsheetId: ss.getId(),
    spreadsheetUrl: ss.getUrl(),
  };
}
