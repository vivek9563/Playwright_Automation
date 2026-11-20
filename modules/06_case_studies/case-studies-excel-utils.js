/**
 * case-studies-excel-utils.js
 * Dedicated Excel generator, non-destructive syncer, and live execution reporter
 * for Vedak CRM — Case Studies & Saved Collections (VD-2310).
 *
 * Workbook location (inside the dedicated folder):
 *   modules/06_case_studies/Vedak_CRM_Case_Studies_TestCases.xlsx
 *
 * Tabs:
 *   - Summary (Executive dashboard with pass rate + category & total execution duration)
 *   - UI Tests
 *   - Functionality Tests
 *   - Major Tests
 *   - Minor Tests
 *   - Edge Cases
 *   - Filters (Who can open this link permission & expiry time scenarios)
 *
 * CLI Usage:
 *   node modules/06_case_studies/case-studies-excel-utils.js --init          # Create/sync workbook (preserves PASS/FAIL)
 *   node modules/06_case_studies/case-studies-excel-utils.js --force-status  # Reset statuses to PENDING
 *   node modules/06_case_studies/case-studies-excel-utils.js --stats         # Print live workbook PASS/FAIL/PENDING & duration stats
 */

'use strict';

const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');

// ════════════════════════════════════════════════════════════════════════════
// CONSTANTS & THEME
// ════════════════════════════════════════════════════════════════════════════

const CASE_STUDIES_EXCEL_PATH = path.join(
  __dirname,
  'Vedak_CRM_Case_Studies_TestCases.xlsx'
);

const TAB_NAMES = [
  'UI Tests',
  'Functionality Tests',
  'Major Tests',
  'Minor Tests',
  'Edge Cases',
  'Filters',
  'Link Expiry',
  'Library Filters',
];

const EXCEL_THEME = {
  HEADER_BG: 'FF1F4E79',      // Corporate deep navy
  HEADER_FONT: 'FFFFFFFF',    // White
  SUMMARY_BG: 'FF2E75B6',     // Blue accent
  SUBHEADER_BG: 'FFEAECEE',   // Subtle table sub-header
  META_LABEL_BG: 'FFF2F2F2',  // Metadata key fill
  TOTAL_ROW_BG: 'FFD9E1F2',   // Grand total highlight
  ZEBRA_BG: 'FFF9FAFB',       // Alternating row striping
  BORDER_COLOR: 'FFD9D9D9',   // Light grey cell border
  PASS_BG: 'FFD9EAD3',        // Soft green
  PASS_FONT: 'FF274E13',
  FAIL_BG: 'FFF4CCCC',        // Soft red
  FAIL_FONT: 'FF990000',
  PENDING_BG: 'FFFFF2CC',     // Soft yellow
  PENDING_FONT: 'FF7F6000',
  SKIPPED_BG: 'FFE5E7EB',     // Soft grey
  SKIPPED_FONT: 'FF374151',
};

const TEST_CASE_COLUMNS = [
  { header: 'Test Case ID', key: 'id', width: 17 },
  { header: 'Test Scenario / Description', key: 'description', width: 38 },
  { header: 'Pre-conditions', key: 'preconditions', width: 32 },
  { header: 'Test Steps', key: 'steps', width: 46 },
  { header: 'Expected Result', key: 'expected', width: 42 },
  { header: 'Actual Result', key: 'actual', width: 38 },
  { header: 'Priority', key: 'priority', width: 12 },
  { header: 'Status', key: 'status', width: 14 },
  { header: 'Execution Duration', key: 'duration', width: 18 },
  { header: 'Execution Date', key: 'date', width: 22 },
  { header: 'Remarks', key: 'remarks', width: 40 },
];

const COL_INDEX = {
  ID: 1,
  DESCRIPTION: 2,
  PRECONDITIONS: 3,
  STEPS: 4,
  EXPECTED: 5,
  ACTUAL: 6,
  PRIORITY: 7,
  STATUS: 8,
  DURATION: 9,
  DATE: 10,
  REMARKS: 11,
};

const SUMMARY_META = {
  title: 'VEDAK CRM (VD-2310) — CASE STUDIES & SAVED COLLECTIONS TEST EXECUTION REPORT',
  testSuite: 'Case Study Library, Saved Collections, Client Sharing & Client Portal E2E Automation',
  module: 'Case Studies (06_case_studies / Branch VD-2310)',
  framework: 'Playwright (@playwright/test)',
  qaEngineer: 'Vedak QA Automation Team',
  environment: 'CRM (http://localhost:5174/case-studies) + Client Portal (http://localhost:5175)',
};

// ════════════════════════════════════════════════════════════════════════════
// TEST CASE DEFINITIONS — DERIVED FROM VD-2310 CODEBASE (36 TEST CASES)
// ════════════════════════════════════════════════════════════════════════════

const CASE_STUDIES_TEST_CASES = {
  'UI Tests': [
    {
      id: 'TC-CS-UI-01',
      description: 'Verify Case Study Library landing page layout, tabs, filters, table headers, and collection sidebar',
      preconditions: '1. User is authenticated with CRM access (hasCRM = true).\n2. CRM frontend (5174) and backend (8074) are running on VD-2310.',
      steps: '1. Navigate to http://localhost:5174/case-studies.\n2. Verify "Library" and "Saved collections" navigation buttons.\n3. Verify "Search title", "Search project briefs", Industries, Functions, Geography, Project year filters, "Clear all", and "Sort results" controls.\n4. Verify table headers: Select all checkbox, ID, Case study, Industry, Function, Geography, Year.\n5. Verify right-side "Your collection" aside panel is visible.',
      expected: 'All navigation tabs, search/filter controls, table columns, pagination bar, and "Your collection" panel render cleanly without layout overlap.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-UI-02',
      description: 'Verify removed legacy actions (Add case study, Import Excel, Saved searches, Save search) are absent',
      preconditions: '1. User is on /case-studies (Library tab).',
      steps: '1. Scan page buttons for legacy labels: "Add case study", "Import Excel", "Saved searches", and "Save search".\n2. Assert count is 0 for all four buttons.',
      expected: 'None of the removed legacy buttons are rendered in VD-2310 UI (project-backed read-only library only).',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-UI-03',
      description: 'Verify empty state UI of "Your collection" panel before selecting any case study',
      preconditions: '1. User is on /case-studies with 0 cases selected and no saved collection opened.',
      steps: '1. Inspect the right-side "Your collection" panel.\n2. Verify count badge shows "0".\n3. Verify empty-state heading "No case studies yet" and helper text "Tick rows in the table to start building a collection.".',
      expected: 'Empty-state placeholder renders with icon, message, and count badge "0".',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-UI-04',
      description: 'Verify Case Study detail drawer (CaseDrawer) UI fields and action footer',
      preconditions: '1. Case studies are loaded in the Library table.',
      steps: '1. Click on any random case study row/title in the table.\n2. Inspect the right-side CaseDrawer sheet.\n3. Verify metadata rows: Industry, Function, Geography, Year, plus Brief/Details sections and "Add to collection" / "In collection" button.',
      expected: 'Drawer slides open cleanly displaying project ID (P-...), title, taxonomy badges, brief/details, and collection action button.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-UI-05',
      description: 'Verify "Review & save" sheet UI elements and case preview list',
      preconditions: '1. At least one random case study is selected in "Your collection".',
      steps: '1. Click "Review & save" button in the collection panel.\n2. Inspect the right-side sheet.\n3. Verify header ("Save collection" / "Update collection"), snapshot note, Title input, "Introduction (optional)" textarea, numbered Case studies preview list, "Back" and "Save collection" buttons.',
      expected: 'Review & save sheet displays all form fields, accurate case count, numbered case preview items, and action buttons.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-UI-06',
      description: 'Verify "Saved collections" tab table columns, count header, and "Shared links" button',
      preconditions: '1. User is on /case-studies.',
      steps: '1. Click the "Saved collections" navigation tab.\n2. Verify URL updates to ?tab=collections.\n3. Verify collection count heading, "Shared links" button, and table columns: Collection, Introduction, Case studies, Updated, Actions (Open, Share, Remove).',
      expected: 'Saved collections table renders with proper headers, formatted dates (en-IN), row action buttons, and top-right "Shared links" button.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-UI-07',
      description: 'Verify "Share collection" dialog UI elements, access mode options, and expiry options',
      preconditions: '1. At least one saved collection exists.',
      steps: '1. Click Share action on a saved collection.\n2. Verify modal title "Share collection", collection title subtitle, and recipient notice.\n3. Open "Who can open this link" combobox and verify options: "Only me", "Selected client members", "Anyone with the link".\n4. Open "Link expires" combobox and verify options: "In 7 days", "In 30 days", "In 90 days", "Never".',
      expected: 'Share modal renders all required labels, 3 supported access modes, 4 expiry options, Cancel button, and "Create saved link" button cleanly.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-UI-08',
      description: 'Verify page responsiveness (no horizontal body overflow) and zero uncaught page/console errors',
      preconditions: '1. User navigates across Library and Saved collections tabs at desktop viewport (1440x900).',
      steps: '1. Measure document.documentElement.scrollWidth vs window.innerWidth.\n2. Inspect collected browser pageerror events across the session.',
      expected: 'No unwanted document-level horizontal overflow and 0 uncaught JavaScript page errors.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
  ],

  'Functionality Tests': [
    {
      id: 'TC-CS-FUNC-01',
      description: 'Verify selecting random case studies via table checkboxes updates "Your collection" panel & count',
      preconditions: '1. Library table has >= 3 case studies loaded.',
      steps: '1. Randomly pick 2-3 distinct rows from the visible Library table.\n2. Click each row checkbox.\n3. Verify row data-state="selected", heading "· N selected", and "Your collection" count badge equals N with matching titles.',
      expected: 'All randomly picked cases appear in "Your collection" in selection order with accurate count indicators.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FUNC-02',
      description: 'Verify adding a random case study from CaseDrawer ("Add to collection") and verifying "In collection" state',
      preconditions: '1. Library table is loaded with at least one unselected case.',
      steps: '1. Click on an unselected case row to open CaseDrawer.\n2. Click "Add to collection" button.\n3. Verify drawer closes and case appears in "Your collection".\n4. Reopen the same case drawer and confirm button displays "In collection" and is disabled.',
      expected: 'Case is added from drawer and subsequent drawer views reflect "In collection" disabled state.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FUNC-03',
      description: 'Verify reordering cases in "Your collection" panel using Move Up / Move Down buttons',
      preconditions: '1. At least 2 random case studies are present in "Your collection".',
      steps: '1. Record order of items #1 and #2 in "Your collection".\n2. Hover item #2 and click "Move <title> up".\n3. Verify item #2 moves to position #1.\n4. Hover item #1 and click "Move <title> down" to verify downward reorder.',
      expected: 'Collection items swap order immediately and first/last boundary buttons disable appropriately.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FUNC-04',
      description: 'Verify saving a collection via "Review & save" with title and optional introduction',
      preconditions: '1. Random case studies are selected in "Your collection".',
      steps: '1. Enter a unique title in "Collection title" input.\n2. Click "Review & save".\n3. Enter an introduction in "Introduction (optional)".\n4. Click "Save collection".\n5. Verify "Collection saved" toast and "Saved" status label in the collection panel header.',
      expected: 'POST /api/crm/case-studies/collections succeeds; sheet closes; toast "Collection saved" and "Saved" indicator appear.',
      actual: '',
      priority: 'Critical',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FUNC-05',
      description: 'Verify newly saved collection is listed in "Saved collections" tab with accurate metadata',
      preconditions: '1. A collection has just been saved.',
      steps: '1. Click "Saved collections" tab.\n2. Locate the newly created collection row by title.\n3. Verify Introduction text, Case studies count, and Updated date match.',
      expected: 'Saved collection appears at top of the Saved collections table with matching title, introduction, item count, and today\'s date.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FUNC-06',
      description: 'Verify clicking "Open" on a saved collection reloads its cases, title, and state into Library panel',
      preconditions: '1. User is on "Saved collections" tab with the saved collection visible.',
      steps: '1. Click "Open" button on the saved collection row.\n2. Verify tab switches back to Library.\n3. Verify "Your collection" panel loads the exact collection title, item count, item list, and "Saved" badge.',
      expected: 'GET /api/crm/case-studies/collections/:id loads snapshots into the active collection panel without data loss.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FUNC-07',
      description: 'Verify updating an opened saved collection (reorder/remove item -> Update collection) persists changes',
      preconditions: '1. Saved collection with >= 2 items is opened in "Your collection".',
      steps: '1. Remove one case study using the X button in "Your collection" (or reorder items).\n2. Verify header changes from "Saved" to "Unsaved changes".\n3. Click "Review & save" -> verify title shows "Update collection".\n4. Click "Update collection" -> verify "Collection saved" toast and updated count in "Saved collections".',
      expected: 'Collection revision increments cleanly on backend and updated item count persists in "Saved collections".',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FUNC-08',
      description: 'Verify exporting/downloading saved collection in Word (.docx), Excel (.xlsx), and PDF formats',
      preconditions: '1. Saved collection is open in "Your collection" panel.',
      steps: '1. Click "Download collection" icon button.\n2. Select "Word (.docx)" and wait for download event (verify filename ends with .docx).\n3. Repeat for "Excel (.xlsx)" and "PDF" (.pdf).',
      expected: 'All three formats (.docx, .xlsx, .pdf) trigger valid browser downloads with matching extensions and non-empty payloads.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FUNC-09',
      description: 'Verify opening "Shared links" dialog displays generated share links with Copy & Revoke actions',
      preconditions: '1. At least one share link has been created for the collection.',
      steps: '1. Switch to "Saved collections" tab.\n2. Click "Shared links" button.\n3. Verify the newly created link row shows collection title, access mode badge, expiry label, readonly URL input, Copy button, and Revoke button.',
      expected: 'Shared links dialog fetches GET /api/crm/case-studies/shares and accurately displays the created share entry.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FUNC-10',
      description: 'Verify deleting a saved collection via Remove icon & confirmation dialog removes it from list',
      preconditions: '1. An automated test collection exists in "Saved collections".',
      steps: '1. Click the trash ("Remove <title>") button on the test collection row.\n2. Verify "Remove collection?" modal appears with warning "Its shared links will also stop working.".\n3. Click destructive "Remove" button.\n4. Verify "Removed" toast and collection row no longer appears in table.',
      expected: 'POST /api/crm/case-studies/collections/:id/remove deletes the collection and refreshes the list.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
  ],

  'Major Tests': [
    {
      id: 'TC-CS-MAJ-01',
      description: 'End-to-End: Pick random case studies, customize order, save to Saved Collections, and verify persistence',
      preconditions: '1. User is logged in on /case-studies with case studies available.',
      steps: '1. Randomly select 3 case studies from the Library table.\n2. Enter unique title, reorder items, open "Review & save", add introduction, and save.\n3. Reload page / switch to "Saved collections" tab.\n4. Confirm collection is persisted with exact case count and metadata.',
      expected: 'End-to-end collection creation persists reliably in MySQL and survives tab switches/reload.',
      actual: '',
      priority: 'Critical',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-MAJ-02',
      description: 'Share Collection: Select "Selected client members" and pick m1@democlient.com from search results',
      preconditions: '1. Saved collection exists.\n2. Client member m1@democlient.com exists and is enabled in DB (isEnabled = 1).',
      steps: '1. Open "Share collection" dialog.\n2. Under "Who can open this link", select "Selected client members".\n3. Type "m1@democlient.com" into "Find client members" input.\n4. Wait for debounced search results from /recipients?q=m1@democlient.com.\n5. Select the checkbox for the m1@democlient.com member.\n6. Verify recipient pill appears and "Create saved link" button becomes enabled.',
      expected: 'm1@democlient.com is returned from /recipients, selected cleanly via checkbox, displayed as a chip, and enables link creation.',
      actual: '',
      priority: 'Critical',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-MAJ-03',
      description: 'Share Collection: Select random expiry time from dropdown, create saved link, and verify generated URL',
      preconditions: '1. Share modal has "Selected client members" and m1@democlient.com selected.',
      steps: '1. Open "Link expires" dropdown.\n2. Randomly select one option from ["In 7 days", "In 30 days", "In 90 days", "Never"].\n3. Click "Create saved link".\n4. Verify "Share link created" toast, "Your link is ready." text, non-empty "Share link" URL containing /casebook/share/, and functional "Copy" button.',
      expected: 'POST /api/crm/case-studies/shares succeeds with chosen random expiry; valid client portal share URL is returned and copyable.',
      actual: '',
      priority: 'Critical',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-MAJ-04',
      description: 'Verify sharing a collection directly from the "Saved collections" tab row Share button',
      preconditions: '1. User is on "Saved collections" tab with the saved collection visible.',
      steps: '1. Click the Share icon button ("Share <title>") in the saved collection row.\n2. Verify "Share collection" modal opens pre-bound to that collection title.\n3. Close modal.',
      expected: 'Row-level Share button launches ShareDialog targeting the selected collection without requiring reopening it in Library.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-MAJ-05',
      description: 'Verify created "Selected client members" link appears in "Shared links" with matching mode & expiry',
      preconditions: '1. A share link was created for m1@democlient with a random expiry.',
      steps: '1. Open "Shared links" modal on "Saved collections" tab.\n2. Locate the newly created link by URL/title.\n3. Verify badge displays "Selected client members".\n4. Verify expiry text matches ("Never expires" if Never, else "Expires <date>").',
      expected: 'Shared links list accurately reflects persisted accessMode and expiresAt from case_study_share_links.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-MAJ-06',
      description: 'Verify revoking an active share link in "Shared links" modal marks it "Revoked" and disables Revoke',
      preconditions: '1. Active share link is visible in "Shared links" modal.',
      steps: '1. Click "Revoke" button on the newly created test share link.\n2. Verify "Link revoked" toast.\n3. Verify link status badge updates to "Revoked" and "Revoke" button becomes disabled.',
      expected: 'POST /api/crm/case-studies/shares/:id/revoke sets revokedAt and UI reflects Revoked state immediately.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-MAJ-07',
      description: 'Verify combined Search (title/brief) + Facet Filters (Industry/Function/Geography/Year) + Clear all',
      preconditions: '1. User is on Library tab with multiple case studies.',
      steps: '1. Enter a search term from an existing case title in "Search title" and verify filtered count updates.\n2. Open Geography or Project year filter, pick an option with count > 0, and verify results narrow.\n3. Click "Clear all" and verify full case study count is restored while existing collection selections remain intact.',
      expected: 'Debounced search and facet counts filter accurately, Clear all resets filters, and cross-filter selections are preserved.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-MAJ-08',
      description: 'Client Portal (5175): Open share link unauthenticated -> Sign in as m1@democlient.com via OTP -> Return to collection',
      preconditions: '1. Share link created for Selected client members (m1@democlient.com).\n2. client.vedak.com (5175) and client.vedak.com-backend are running.',
      steps: '1. Open the generated /casebook/share/<token> link in a fresh unauthenticated browser context.\n2. Verify "Sign in to view this collection" challenge and click "Sign in".\n3. On /signin, enter m1@democlient.com and submit to send OTP.\n4. Retrieve 6-digit OTP from local Redis (key: m1@democlient.com) and submit.\n5. Confirm automatic redirect back to /casebook/share/<token>.',
      expected: 'Unauthenticated user is prompted to sign in; after OTP login as m1@democlient.com, sessionStorage returnTo redirects straight to the shared collection.',
      actual: '',
      priority: 'Critical',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-MAJ-09',
      description: 'Client Portal (5175): Verify shared collection viewer, read-only case detail sheet & Word/Excel/PDF downloads',
      preconditions: '1. Authenticated as m1@democlient.com on /casebook/share/<token>.',
      steps: '1. Verify collection title, introduction, and exact case study count match the saved collection.\n2. Click a case study row to open the read-only detail sheet; verify Industry, Function, Geography, Year & close sheet.\n3. Click Word, Excel, and PDF download buttons and verify valid file downloads.',
      expected: 'Client member views read-only case snapshots and successfully downloads .docx, .xlsx, and .pdf exports.',
      actual: '',
      priority: 'Critical',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-MAJ-10',
      description: 'Client Portal (5175): Verify collection appears under "Shared with me" (/app/case-studies) and opens cleanly',
      preconditions: '1. Authenticated as m1@democlient.com on Client Portal.',
      steps: '1. Click the "Shared with me" back link (or navigate to http://localhost:5175/app/case-studies).\n2. Verify the shared collection appears in the table with matching title, case study count, and expiry label.\n3. Click the collection row and verify it opens at /app/case-studies/<shareId>.',
      expected: '"Shared with me" lists the assigned collection and navigates cleanly into its viewer.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
  ],

  'Minor Tests': [
    {
      id: 'TC-CS-MIN-01',
      description: 'Verify sorting results by "Title A–Z", "Year, newest first", and back to "Latest added"',
      preconditions: '1. User is on Library tab with >= 2 case studies.',
      steps: '1. Open "Sort results" dropdown and select "Title A–Z"; verify table refreshes.\n2. Select "Year, newest first"; verify table refreshes.\n3. Restore "Latest added".',
      expected: 'All three sort modes trigger /search cleanly and reorder rows without errors.',
      actual: '',
      priority: 'Low',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-MIN-02',
      description: 'Verify pagination (Next / Previous page) preserves selected cases in "Your collection"',
      preconditions: '1. Library has > 25 case studies (multiple pages).',
      steps: '1. Select a random case on Page 1.\n2. Click Next page in pagination bar and verify page range updates (e.g. 26 - 50).\n3. Verify "Your collection" count remains unchanged.\n4. Click Previous page and confirm original row stays checked.',
      expected: 'Selection state persists seamlessly across pagination transitions.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-MIN-03',
      description: 'Verify "Start a new collection" button resets collection drawer cleanly when state is clean',
      preconditions: '1. A saved collection (no unsaved changes) is currently loaded in "Your collection".',
      steps: '1. Click "Start a new collection" (FolderPlus icon) in collection header.\n2. Verify collection resets immediately to "No case studies yet" with count 0.',
      expected: 'Active collection clears without discard warning when dirty === false.',
      actual: '',
      priority: 'Low',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-MIN-04',
      description: 'Verify removing a selected client member chip in Share modal updates recipient list and button state',
      preconditions: '1. Share modal has "Selected client members" selected and m1@democlient added.',
      steps: '1. Click the X ("Remove recipient ...") button on the m1@democlient chip.\n2. Verify chip disappears and checkbox unchecks.\n3. Verify "Create saved link" button becomes disabled again.',
      expected: 'Recipient removal updates UI state immediately and enforces non-empty recipient validation.',
      actual: '',
      priority: 'Low',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-MIN-05',
      description: 'Verify Cancel in Remove collection dialog and Back in Review & save sheet dismiss safely without mutation',
      preconditions: '1. A saved collection exists.',
      steps: '1. Open "Review & save" and click "Back" -> verify sheet closes without saving.\n2. On "Saved collections" tab, click Remove icon -> click "Cancel" -> verify collection remains in table.',
      expected: 'Cancel/Back actions cleanly dismiss modals/sheets with zero destructive side effects.',
      actual: '',
      priority: 'Low',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
  ],

  'Edge Cases': [
    {
      id: 'TC-CS-EDGE-01',
      description: 'Verify blank or whitespace-only collection title keeps "Save collection" disabled',
      preconditions: '1. At least 1 random case is selected in "Your collection".',
      steps: '1. Clear "Collection title" or enter only spaces ("   ").\n2. Click "Review & save".\n3. Verify "Save collection" button is disabled.',
      expected: 'UI enforces required non-empty trimmed title before allowing collection persistence.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-EDGE-02',
      description: 'Verify "Discard unsaved changes?" confirmation popover on dirty collection ("Keep editing" vs "Discard")',
      preconditions: '1. At least 1 case is selected with unsaved changes (dirty = true).',
      steps: '1. Click "Start a new collection" icon.\n2. Verify popover "Discard unsaved changes?" appears with "Keep editing" and "Discard" buttons.\n3. Click "Keep editing" -> verify collection items remain intact.\n4. Click "Start a new collection" again -> click "Discard" -> verify collection resets to 0.',
      expected: 'Dirty-state guard protects user from accidental data loss and respects both Keep editing and Discard.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-EDGE-03',
      description: 'Verify client member search minimum length (< 2 chars) and no-match empty state',
      preconditions: '1. Share modal is open with "Selected client members" selected.',
      steps: '1. Type a single character ("a") into "Find client members" -> verify no "No matching client members" or search list appears.\n2. Type a non-existent query ("zzznomatch999xyz") -> wait for debounce -> verify "No matching client members" message renders.',
      expected: 'Frontend skips /recipients query when trimmed length < 2 and displays graceful empty message for unmatched queries.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-EDGE-04',
      description: 'Verify "Create saved link" remains disabled when "Selected client members" has 0 recipients',
      preconditions: '1. Share modal is open for a saved collection.',
      steps: '1. Select "Selected client members" in "Who can open this link".\n2. Do not select any client member.\n3. Assert "Create saved link" button is disabled.',
      expected: 'Cannot create a client_members share link without selecting at least one client member.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-EDGE-05',
      description: 'Verify "Select all matching case studies" header checkbox on a filtered search subset and toggle off',
      preconditions: '1. Library is filtered to a small matching subset (e.g. via Search title).',
      steps: '1. Filter Library by a specific title keyword so matching count is small (1-10).\n2. Click header checkbox "Select all matching case studies".\n3. Verify all matching rows are added to "Your collection".\n4. Click header checkbox again to unselect all matching rows.',
      expected: 'POST /api/crm/case-studies/keys paginates and toggles all filtered matches accurately without error.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-EDGE-06',
      description: 'Verify removed "Anyone with the link and passcode" option is absent from UI and rejected by backend API',
      preconditions: '1. Share modal is open for a saved collection.\n2. Both crm-frontend and crm-backend only support ["private", "public", "client_members"].',
      steps: '1. Open "Who can open this link" dropdown in Share modal and verify "Anyone with the link and passcode" is not present.\n2. Send a direct POST /api/crm/case-studies/shares with accessMode="passcode" using authenticated context.\n3. Verify backend responds with HTTP 400 and message "Invalid access mode.".',
      expected: 'Removed passcode option is absent in UI and rejected cleanly by backend API (full FE/BE parity).',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-EDGE-07',
      description: 'Client Portal (5175): Revisit revoked share link as m1@democlient.com and verify "Collection link unavailable"',
      preconditions: '1. Share link has been revoked in CRM "Shared links" modal.\n2. Client member m1@democlient.com is authenticated in Client Portal.',
      steps: '1. Navigate back to the revoked /casebook/share/<token> URL in the Client Portal context.\n2. Verify "Collection link unavailable" screen renders and case study content is not exposed.',
      expected: 'Revoked share link returns 410 Gone and displays "Collection link unavailable" immediately.',
      actual: '',
      priority: 'Critical',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
  ],
  'Filters': [
    {
      id: 'TC-CS-FILTER-01',
      description: 'Verify single Industries filter with specific value displays matching records',
      preconditions: 'Case Studies Library page is loaded with 474+ case studies displayed.',
      steps: '1. Click on Industries filter dropdown.\n2. Select one specific industry (e.g., "Banking, Insurance & Payment Services").\n3. Verify table updates to show only cases matching selected industry.\n4. Count visible records and verify they match expected count for that industry.',
      expected: 'Table displays only case studies with selected industry. Record count is accurate. All other industries filtered out.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-02',
      description: 'Verify combined Industries + Functions filters show only matching records',
      preconditions: 'Case Studies Library with Industries and Functions filters available.',
      steps: '1. Select one Industry (e.g., "Banking, Insurance").\n2. Select one Function (e.g., "Credit & Lending").\n3. Verify table displays only cases matching BOTH conditions (AND logic).\n4. Verify record count is accurate for combination.',
      expected: 'Table shows only cases with selected Industry AND selected Function. No cases missing selected criteria. Count is correct.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-03',
      description: 'Verify combined Industries + Geography filters show matching records',
      preconditions: 'Industries and Geography filters are available.',
      steps: '1. Select one Industry (e.g., "Commercial Equipment & Machinery").\n2. Select one Geography (e.g., "United States").\n3. Verify table updates to show only cases matching both criteria.\n4. Validate record count accuracy.',
      expected: 'Table displays only cases with selected Industry AND Geography. Results are accurate and complete.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-04',
      description: 'Verify all 4 filters combined show correct intersection of records',
      preconditions: 'All 4 filters (Industries, Functions, Geography, Project Year) are available.',
      steps: '1. Select one value from each filter: Industries, Functions, Geography, Project Year.\n2. Observe table updates with AND logic applied across all 4 filters.\n3. Verify no cases outside the combined criteria are displayed.\n4. Validate record count matches expected intersection.',
      expected: 'Table shows only cases matching ALL 4 selected criteria. Record count is accurate. All results satisfy all filter conditions.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-05',
      description: 'Verify search by Title with filter combination shows matching results',
      preconditions: 'Case Studies Library with search box and filters available.',
      steps: '1. Apply one filter (e.g., Industries = "Commercial Equipment").\n2. Enter search term in "Search title" (e.g., "Market Assessment").\n3. Verify table shows only cases matching BOTH filter and search term.\n4. Validate results are case-insensitive and partial matches work.',
      expected: 'Table displays only cases with selected Industry AND matching title. Search is case-insensitive. Partial matches are found.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-06',
      description: 'Verify search by Project Briefs with filter combination shows matching results',
      preconditions: 'Case Studies Library with Project Briefs search and filters available.',
      steps: '1. Apply one filter (e.g., Functions = "Market Research & Strategy").\n2. Enter search term in "Search project briefs" (e.g., "assessment" or "analysis").\n3. Verify table shows only cases matching both conditions.\n4. Validate search matches content in project briefs field.',
      expected: 'Table displays only cases with selected Function AND matching project briefs. Search is accurate and case-insensitive.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-07',
      description: 'Verify Title search and Project Briefs search together with filters',
      preconditions: 'All search and filter controls available.',
      steps: '1. Apply 2 filters (e.g., Industries + Geography).\n2. Enter search term in Title box (e.g., "Finance").\n3. Enter search term in Project Briefs box (e.g., "risk").\n4. Verify table shows only cases matching ALL criteria (2 filters + 2 searches).',
      expected: 'Table displays only cases matching all criteria. AND logic applied across all search/filter conditions. Results are accurate.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-08',
      description: 'Verify multiple values selection within single filter with other filters',
      preconditions: 'Industries filter allows multiple selection. Other filters available.',
      steps: '1. Select 2 Industries (e.g., "Banking" AND "Healthcare").\n2. Select 1 Function (e.g., "Strategic Planning").\n3. Verify table shows cases matching (Industry1 OR Industry2) AND Function.\n4. Validate OR logic within Industry filter, AND logic between filters.',
      expected: 'Table displays cases with (Industry1 OR Industry2) AND Function. OR logic within filter, AND logic between filters. Results correct.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-09',
      description: 'Verify filter + search shows zero results when no matches exist',
      preconditions: 'Case Studies Library loaded. Filters and search available.',
      steps: '1. Select very specific filter combination (e.g., rare Industry + Function).\n2. Enter search term that does NOT match any results (e.g., "xyznonexistent").\n3. Verify table shows zero case studies.\n4. Verify "No matching results" message or similar empty state displayed.',
      expected: 'Table shows no results. Empty state message displayed. User understands no cases match current criteria.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-10',
      description: 'Verify clearing individual filters maintains other filters and searches',
      preconditions: 'Multiple filters and search terms applied simultaneously.',
      steps: '1. Apply 3 filters + 1 search term.\n2. Clear one filter (e.g., Industries).\n3. Verify remaining 2 filters and search term still active.\n4. Verify table updates to reflect removal of single filter only.',
      expected: 'Clearing one filter removes only that filter\'s effect. Other filters and search terms remain active. Table updates correctly.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-11',
      description: 'Verify "Clear all" removes all filters and searches simultaneously',
      preconditions: 'Multiple filters and search terms applied.',
      steps: '1. Apply 3-4 filters + multiple search terms.\n2. Click "Clear all" button.\n3. Verify all filters are cleared (dropdowns reset).\n4. Verify search boxes are emptied.\n5. Verify table shows all 474 case studies again.',
      expected: 'All filters and searches cleared in one action. Table displays full library. All controls reset to default state.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-12',
      description: 'Verify filter results count header updates with each filter change',
      preconditions: 'Case Studies Library loaded. Result count header visible.',
      steps: '1. Note initial count (474 case studies).\n2. Apply first filter and note new count.\n3. Apply second filter and note new count (should be <= previous).\n4. Clear filters and verify count returns to 474.',
      expected: 'Result count updates dynamically with each filter application. Count decreases as filters narrow results. Count increases when filters removed.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-13',
      description: 'Verify filter + search performance with large result sets (< 2 seconds)',
      preconditions: 'Case Studies Library with 474+ cases loaded.',
      steps: '1. Apply 2 filters + 1 search term.\n2. Measure time from action to table update completion.\n3. Verify response time is < 2 seconds.\n4. Repeat with different filter/search combinations.',
      expected: 'All filter and search operations complete in < 2 seconds. UI remains responsive. No lag or jank during updates.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-14',
      description: 'Verify Title search is case-insensitive and matches partial text',
      preconditions: 'Case Studies Library with Title search box available.',
      steps: '1. Enter lowercase search term (e.g., "finance").\n2. Verify results include cases with "Finance", "FINANCE", "FinAnce", etc.\n3. Enter partial search term (e.g., "market" to match "Marketing", "Market Assessment").\n4. Verify partial matches are found.',
      expected: 'Title search is case-insensitive. Partial text matches are found. All relevant results displayed regardless of case.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-15',
      description: 'Verify Project Briefs search is case-insensitive and matches partial text',
      preconditions: 'Case Studies Library with Project Briefs search available.',
      steps: '1. Enter lowercase search term (e.g., "assessment").\n2. Verify results include cases with matching briefs regardless of case.\n3. Enter partial term (e.g., "risk").\n4. Verify all relevant cases with "risk management", "risk assessment", etc. are found.',
      expected: 'Project Briefs search is case-insensitive. Partial matches work correctly. All relevant results displayed.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-16',
      description: 'Verify filter state persists across Library tab interactions',
      preconditions: 'Filters applied in Library tab.',
      steps: '1. Apply filters and search terms.\n2. Scroll down through table (pagination).\n3. Navigate to page 2 or 3.\n4. Verify filters and search terms remain active.\n5. Verify results only show filtered cases across all pages.',
      expected: 'Filter and search state persists across pagination and scrolling. User can browse results while filters remain active.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-17',
      description: 'Verify filter + search with case detail drawer interaction',
      preconditions: 'Filters and search applied. Case studies visible in filtered results.',
      steps: '1. Apply filters and search.\n2. Click on a case study from filtered results to open detail drawer.\n3. Verify correct case details display.\n4. Close drawer and verify filtered results still visible.',
      expected: 'Case detail drawer opens with correct filtered case. Filtered state maintained after closing drawer.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-18',
      description: 'Verify adding filtered cases to collection reflects filter scope',
      preconditions: 'Filters and search applied showing subset of cases.',
      steps: '1. Apply filters to show specific subset (e.g., 10 cases).\n2. Use "Select all matching case studies" button.\n3. Verify collection populates with only filtered cases (10, not 474).\n4. Navigate to "Review & save" and verify case count matches filter result count.',
      expected: '"Select all" respects active filters. Collection includes only filtered cases. Count is accurate.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-19',
      description: 'Verify table column sorting works with applied filters',
      preconditions: 'Filters applied showing subset of case studies.',
      steps: '1. Apply Industry filter.\n2. Click table column headers to sort (by ID, Case Study, Year, etc.).\n3. Verify table sorts only filtered results.\n4. Verify filtered state maintained during sorting.',
      expected: 'Table sorts correctly within filtered results. Filtered state maintained. Sorting does not remove filters.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-CS-FILTER-20',
      description: 'Verify invalid/empty search terms handling with filters applied',
      preconditions: 'Filters are applied.',
      steps: '1. Apply one filter (e.g., Industries).\n2. Enter space characters in search box (empty search).\n3. Verify table shows all filtered cases (search ignored).\n4. Enter special characters and verify handling.',
      expected: 'Empty/space-only searches are handled gracefully. Special characters either escaped or handled safely. Filters remain active.',
      actual: '',
      priority: 'Low',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
  ],
  'Library Filters': [
    {
      id: 'TC-LF-CRM-01',
      description: 'Verify Industries filter dropdown displays all available industry options',
      preconditions: 'Case Studies Library page is loaded with case studies displayed in the table.',
      steps: '1. Click on the "Industries filter" button.\n2. Verify dropdown opens and displays all available industry options.\n3. Verify count of industries is correct.\n4. Close dropdown.',
      expected: 'Industries dropdown displays all available industry options with correct count. All options are clickable.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-02',
      description: 'Verify single industry filter applies correctly and results update',
      preconditions: 'Case Studies Library page is loaded. Industries filter dropdown is accessible.',
      steps: '1. Click Industries filter button.\n2. Select one industry option (e.g., "Retail & E-commerce").\n3. Verify table updates to show only cases with selected industry.\n4. Verify results count is accurate.',
      expected: 'Table filters to show only cases matching selected industry. No cases from other industries appear in results.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-03',
      description: 'Verify multiple industries selection',
      preconditions: 'Industries filter is accessible. At least one industry is selected.',
      steps: '1. Click Industries filter.\n2. Select multiple industry options (e.g., "Retail", "Healthcare", "Financial Services").\n3. Verify table displays cases from all selected industries (OR logic).\n4. Verify results count reflects total from all selections.',
      expected: 'Table displays cases from multiple selected industries. OR logic applied between selections.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-04',
      description: 'Verify industry filter can be cleared/reset',
      preconditions: 'At least one industry filter is applied.',
      steps: '1. With industry filter applied, click "Clear all" button or unselect industries.\n2. Verify filter is cleared and all case studies display again.\n3. Verify dropdown returns to default state.',
      expected: 'Industry filter is cleared. All case studies are displayed. Dropdown returns to default.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-05',
      description: 'Verify Functions filter dropdown displays all available function options',
      preconditions: 'Case Studies Library page is loaded.',
      steps: '1. Click on the "Functions filter" button.\n2. Verify dropdown opens and displays all available function options.\n3. Verify count of functions is correct.\n4. Close dropdown.',
      expected: 'Functions dropdown displays all available function options with correct count. All options are clickable.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-06',
      description: 'Verify Functions filter applies correctly',
      preconditions: 'Functions filter is accessible.',
      steps: '1. Click Functions filter button.\n2. Select one function option.\n3. Verify table updates to show only cases with selected function.\n4. Verify no cases from other functions appear.',
      expected: 'Table filters to show only cases matching selected function. Results are accurate.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-07',
      description: 'Verify multiple functions selection',
      preconditions: 'Functions filter is accessible.',
      steps: '1. Click Functions filter.\n2. Select multiple function options.\n3. Verify table displays cases from all selected functions.\n4. Verify OR logic applied between selections.',
      expected: 'Table displays cases from multiple selected functions. OR logic correctly applied.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-08',
      description: 'Verify Geography filter dropdown displays all geographic regions',
      preconditions: 'Case Studies Library page is loaded.',
      steps: '1. Click on the "Geography filter" button.\n2. Verify dropdown opens and displays all available geographic regions.\n3. Verify count of regions is correct.\n4. Close dropdown.',
      expected: 'Geography dropdown displays all available regions with correct count. All options are clickable.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-09',
      description: 'Verify Geography filter applies correctly',
      preconditions: 'Geography filter is accessible.',
      steps: '1. Click Geography filter button.\n2. Select one geography option.\n3. Verify table updates to show only cases from selected region.\n4. Verify no cases from other geographies appear.',
      expected: 'Table filters to show only cases matching selected geography. Results are accurate.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-10',
      description: 'Verify multiple geographies selection',
      preconditions: 'Geography filter is accessible.',
      steps: '1. Click Geography filter.\n2. Select multiple geography options.\n3. Verify table displays cases from all selected geographies.\n4. Verify OR logic applied.',
      expected: 'Table displays cases from multiple selected geographies. OR logic correctly applied.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-11',
      description: 'Verify Project year filter dropdown displays all available years',
      preconditions: 'Case Studies Library page is loaded.',
      steps: '1. Click on the "Project year filter" button.\n2. Verify dropdown opens and displays all available project years.\n3. Verify count of years is correct.\n4. Close dropdown.',
      expected: 'Project year dropdown displays all available years with correct count. All options are clickable.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-12',
      description: 'Verify Project year filter applies correctly',
      preconditions: 'Project year filter is accessible.',
      steps: '1. Click Project year filter button.\n2. Select one year option.\n3. Verify table updates to show only cases from selected year.\n4. Verify no cases from other years appear.',
      expected: 'Table filters to show only cases matching selected year. Results are accurate.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-13',
      description: 'Verify multiple years selection',
      preconditions: 'Project year filter is accessible.',
      steps: '1. Click Project year filter.\n2. Select multiple year options.\n3. Verify table displays cases from all selected years.\n4. Verify OR logic applied.',
      expected: 'Table displays cases from multiple selected years. OR logic correctly applied.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-14',
      description: 'Verify combined filters work together',
      preconditions: 'Multiple filters are accessible (Industries, Functions, Geography, Year).',
      steps: '1. Apply Industry filter (select 1-2 options).\n2. Apply Function filter (select 1-2 options).\n3. Apply Geography filter (select 1 option).\n4. Apply Year filter (select 1 option).\n5. Verify table displays only cases matching ALL filters (AND logic between filter types).',
      expected: 'Table filters correctly with AND logic between filter types. Only cases matching all applied criteria are shown.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-15',
      description: 'Verify "Clear all" button resets all applied filters simultaneously',
      preconditions: 'Multiple filters are applied (Industries, Functions, Geography, Year).',
      steps: '1. With all filters applied, click "Clear all" button.\n2. Verify all filter selections are cleared simultaneously.\n3. Verify all case studies are displayed again (original count).\n4. Verify all dropdowns return to default state.',
      expected: 'All filters cleared in one action. All case studies displayed. Dropdowns reset to default.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-16',
      description: 'Verify filter results count updates correctly',
      preconditions: 'Case Studies Library with 526+ total case studies loaded.',
      steps: '1. Note initial result count (should be ~526).\n2. Apply one filter (e.g., single industry).\n3. Verify result count decreases to match filtered cases.\n4. Apply additional filter (e.g., function).\n5. Verify count decreases further.',
      expected: 'Result count header dynamically updates with each filter application. Count is accurate.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CRM-17',
      description: 'Verify filter state persists across navigation',
      preconditions: 'Filters are applied in Library tab.',
      steps: '1. Apply filters to Library tab.\n2. Click "Saved collections" tab.\n3. Return to "Library" tab.\n4. Verify applied filters are either cleared or state is managed by app design.',
      expected: 'Filter state is properly managed (cleared on tab switch or persisted based on app design).',
      actual: '',
      priority: 'Low',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CLIENT-01',
      description: 'Verify filters not visible on Client Portal',
      preconditions: 'Client Portal is accessible (http://localhost:5175).',
      steps: '1. Access Client Portal shared collection or public library.\n2. Verify no Industries, Functions, Geography, or Project Year filters are visible.\n3. Verify "Clear all" button is absent.',
      expected: 'Filters are hidden/not rendered on Client Portal. Only Client-facing UI controls visible.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-CLIENT-02',
      description: 'Verify shared collection read-only mode',
      preconditions: 'A collection is shared with Client Portal access link.',
      steps: '1. Access shared collection from Client Portal via share link.\n2. Verify no filter controls are visible.\n3. Verify collection is in read-only mode.\n4. Verify no edit or deletion options available.',
      expected: 'Shared collection displays in read-only mode without filter controls or edit options.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-PERF-01',
      description: 'Verify filter response time for large result sets (< 2 seconds)',
      preconditions: 'Case Studies Library loaded with 500+ cases.',
      steps: '1. Measure time from clicking filter button to dropdown opening.\n2. Select filter option and measure time to table update completion.\n3. Verify response time is < 2 seconds.',
      expected: 'Filter interactions respond in < 2 seconds. UI remains responsive.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LF-PERF-02',
      description: 'Verify "Clear all" performs quickly even with many filters applied',
      preconditions: 'Multiple filters are applied (all 4 filter types with multiple selections each).',
      steps: '1. With max filters applied, measure time from clicking "Clear all" to full table restoration.\n2. Verify response time is < 1 second.\n3. Verify no UI lag or jank during clear operation.',
      expected: '"Clear all" operation completes in < 1 second without UI freezing or lag.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
  ],
  'Link Expiry': [
    {
      id: 'TC-LE-01',
      description: 'Verify "Link expires" dropdown displays all 4 expiry options',
      preconditions: 'User is authenticated. A collection is saved and Share dialog is open.',
      steps: '1. Open a saved collection from Saved Collections tab.\n2. Click the "Share" button to open Share Collection dialog.\n3. Click on "Link expires" dropdown.\n4. Verify all 4 options are visible and selectable.',
      expected: 'Dropdown displays exactly 4 options: "In 7 days", "In 30 days", "In 90 days", "Never".',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-02',
      description: 'Verify creating link with expiry "In 7 days" and verify URL generation',
      preconditions: 'Share Collection dialog is open with "Anyone with the link" permission.',
      steps: '1. Select "In 7 days" from "Link expires" dropdown.\n2. Click "Create saved link" button.\n3. Verify share link is generated.\n4. Verify URL generation is successful.',
      expected: 'Share link created successfully with 7-day expiry. URL is generated and can be copied.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-03',
      description: 'Verify selecting expiry "In 7 days" updates dropdown state',
      preconditions: 'Share Collection dialog is open.',
      steps: '1. Click "Link expires" dropdown.\n2. Select "In 7 days".\n3. Click outside dropdown to close it.\n4. Click dropdown again to verify "In 7 days" is selected.',
      expected: 'Dropdown state persists. "In 7 days" remains selected after close and reopen.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-04',
      description: 'Verify creating link with expiry "In 30 days" and verify URL generation',
      preconditions: 'Share Collection dialog is open with "Anyone with the link" permission.',
      steps: '1. Select "In 30 days" from "Link expires" dropdown.\n2. Click "Create saved link" button.\n3. Verify share link is generated.\n4. Verify URL generation is successful.',
      expected: 'Share link created successfully with 30-day expiry. URL is generated and can be copied.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-05',
      description: 'Verify selecting expiry "In 30 days" updates dropdown state',
      preconditions: 'Share Collection dialog is open.',
      steps: '1. Click "Link expires" dropdown.\n2. Select "In 30 days".\n3. Click outside dropdown to close it.\n4. Click dropdown again to verify "In 30 days" is selected.',
      expected: 'Dropdown state persists. "In 30 days" remains selected after close and reopen.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-06',
      description: 'Verify creating link with expiry "In 90 days" and verify URL generation',
      preconditions: 'Share Collection dialog is open with "Anyone with the link" permission.',
      steps: '1. Select "In 90 days" from "Link expires" dropdown.\n2. Click "Create saved link" button.\n3. Verify share link is generated.\n4. Verify URL generation is successful.',
      expected: 'Share link created successfully with 90-day expiry. URL is generated and can be copied.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-07',
      description: 'Verify selecting expiry "In 90 days" updates dropdown state',
      preconditions: 'Share Collection dialog is open.',
      steps: '1. Click "Link expires" dropdown.\n2. Select "In 90 days".\n3. Click outside dropdown to close it.\n4. Click dropdown again to verify "In 90 days" is selected.',
      expected: 'Dropdown state persists. "In 90 days" remains selected after close and reopen.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-08',
      description: 'Verify creating link with expiry "Never" and verify URL generation',
      preconditions: 'Share Collection dialog is open with "Anyone with the link" permission.',
      steps: '1. Select "Never" from "Link expires" dropdown.\n2. Click "Create saved link" button.\n3. Verify share link is generated.\n4. Verify URL generation is successful.',
      expected: 'Share link created successfully with no expiry. URL is generated and can be copied.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-09',
      description: 'Verify selecting expiry "Never" updates dropdown state',
      preconditions: 'Share Collection dialog is open.',
      steps: '1. Click "Link expires" dropdown.\n2. Select "Never".\n3. Click outside dropdown to close it.\n4. Click dropdown again to verify "Never" is selected.',
      expected: 'Dropdown state persists. "Never" remains selected after close and reopen.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-10',
      description: 'Verify expiry dropdown behavior when Share dialog is reopened',
      preconditions: 'Share Collection dialog has been used to create a share link.',
      steps: '1. Create a share link with specific expiry option (e.g., "In 7 days").\n2. Close Share dialog.\n3. Click Share button again to reopen dialog.\n4. Click "Link expires" dropdown.\n5. Verify dropdown resets to default state.',
      expected: 'Share dialog resets. "Link expires" dropdown resets to default on reopen.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-11',
      description: 'Verify expiry setting does not affect "Who can open" and selected members',
      preconditions: 'Share Collection dialog is open with custom member selection applied.',
      steps: '1. Set "Who can open" to "Selected client members".\n2. Search and select specific members.\n3. Select expiry option (e.g., "In 7 days").\n4. Verify "Who can open" selection remains unchanged.\n5. Verify member selections persist.',
      expected: 'Expiry setting is independent. "Who can open" and selected members remain unchanged when expiry is modified.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-12',
      description: 'Verify "Never" expiry creates non-expiring share link',
      preconditions: 'Share Collection dialog is open.',
      steps: '1. Set "Who can open" to "Anyone with the link".\n2. Select "Never" from "Link expires" dropdown.\n3. Click "Create saved link".\n4. Verify no expiry timestamp is set in generated URL.\n5. Verify link can be accessed indefinitely.',
      expected: 'Share link created without expiry. No expiry date shown in link metadata. Link remains valid indefinitely.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-13',
      description: 'Cleanup: Close expiry test dialog',
      preconditions: 'Share Collection dialog is open.',
      steps: '1. If Share dialog is open, close it by clicking X or Cancel button.\n2. Verify dialog is closed and table is visible.\n3. Verify no pending unsaved changes.',
      expected: 'Share dialog closed successfully. UI returns to normal state.',
      actual: '',
      priority: 'Low',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-14',
      description: 'Verify "In 7 days" expiry option with Selected members creates accessible link (retry)',
      preconditions: 'Share Collection dialog is open.',
      steps: '1. Set "Who can open" to "Selected client members".\n2. Search and select a member (e.g., m1@democlient.com).\n3. Select "In 7 days" expiry.\n4. Click "Create saved link".\n5. Verify link is generated with 7-day access window for selected member.',
      expected: 'Share link created with 7-day expiry for selected member. Only selected member can access within 7 days.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-15',
      description: 'Verify "In 30 days" expiry option with Selected members creates accessible link (retry)',
      preconditions: 'Share Collection dialog is open.',
      steps: '1. Set "Who can open" to "Selected client members".\n2. Search and select a member.\n3. Select "In 30 days" expiry.\n4. Click "Create saved link".\n5. Verify link is generated with 30-day access window for selected member.',
      expected: 'Share link created with 30-day expiry for selected member. Only selected member can access within 30 days.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-16',
      description: 'Verify "In 90 days" expiry option with Selected members creates accessible link (retry)',
      preconditions: 'Share Collection dialog is open.',
      steps: '1. Set "Who can open" to "Selected client members".\n2. Search and select a member.\n3. Select "In 90 days" expiry.\n4. Click "Create saved link".\n5. Verify link is generated with 90-day access window for selected member.',
      expected: 'Share link created with 90-day expiry for selected member. Only selected member can access within 90 days.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-17',
      description: 'Verify "Never" expiry option with Selected members creates permanent access link (retry)',
      preconditions: 'Share Collection dialog is open.',
      steps: '1. Set "Who can open" to "Selected client members".\n2. Search and select a member.\n3. Select "Never" expiry.\n4. Click "Create saved link".\n5. Verify link is generated without expiry for selected member.',
      expected: 'Share link created without expiry for selected member. Selected member has permanent access.',
      actual: '',
      priority: 'High',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-18',
      description: 'Verify expiry dropdown resets on fresh collection share (retry)',
      preconditions: 'A second collection has been created for expiry testing.',
      steps: '1. Create a new collection or open a different saved collection.\n2. Click Share button to open Share dialog.\n3. Click "Link expires" dropdown.\n4. Verify dropdown displays all 4 options and no previous selection is retained.',
      expected: 'Fresh Share dialog resets all selections. Expiry dropdown shows default state with all 4 options available.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
    {
      id: 'TC-LE-19',
      description: 'Verify random expiry option selection and URL validation (retry)',
      preconditions: 'Share Collection dialog is open.',
      steps: '1. Randomly select one of the 4 expiry options.\n2. Create share link.\n3. Copy the generated URL.\n4. Verify URL contains correct expiry metadata/timestamp.\n5. Validate URL format and structure.',
      expected: 'Share link URL is valid and contains correct expiry information based on selected option.',
      actual: '',
      priority: 'Medium',
      status: 'PENDING',
      duration: '—',
      remarks: 'Not yet executed',
    },
  ],
};

// ════════════════════════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ════════════════════════════════════════════════════════════════════════════

function getISTExecutionDate(date = new Date()) {
  const ist = new Date(date.getTime() + 5.5 * 60 * 60 * 1000);
  const pad = (n) => String(n).padStart(2, '0');
  return `${ist.getUTCFullYear()}-${pad(ist.getUTCMonth() + 1)}-${pad(ist.getUTCDate())} ${pad(ist.getUTCHours())}:${pad(ist.getUTCMinutes())}:${pad(ist.getUTCSeconds())} IST`;
}

function formatDuration(ms) {
  if (ms === null || ms === undefined || Number.isNaN(Number(ms)) || Number(ms) < 0) {
    return '—';
  }
  const n = Math.round(Number(ms));
  if (n < 1000) return `${n} ms`;
  if (n < 60_000) return `${(n / 1000).toFixed(2)} s`;
  const mins = Math.floor(n / 60_000);
  const secs = ((n % 60_000) / 1000).toFixed(2);
  return `${mins}m ${secs}s`;
}

function parseDurationToMs(text) {
  const str = String(text || '').trim();
  if (!str || str === '—' || str === '-') return 0;
  const minMatch = str.match(/^(\d+)\s*m\s+([\d.]+)\s*s$/i);
  if (minMatch) return Math.round(Number(minMatch[1]) * 60_000 + Number(minMatch[2]) * 1000);
  const secMatch = str.match(/^([\d.]+)\s*s$/i);
  if (secMatch) return Math.round(Number(secMatch[1]) * 1000);
  const msMatch = str.match(/^([\d.]+)\s*ms$/i);
  if (msMatch) return Math.round(Number(msMatch[1]));
  return 0;
}

function cellText(cell) {
  const v = cell ? cell.value : '';
  if (v === null || v === undefined) return '';
  if (typeof v === 'object' && Array.isArray(v.richText)) {
    return v.richText.map((r) => r.text).join('').trim();
  }
  if (typeof v === 'object' && v.result !== undefined) {
    return String(v.result).trim();
  }
  return String(v).trim();
}

function applyStatusCellStyle(cell, status, theme = EXCEL_THEME) {
  const upper = String(status || 'PENDING').toUpperCase();
  if (upper.includes('PASS')) {
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: theme.PASS_BG } };
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: theme.PASS_FONT } };
  } else if (upper.includes('FAIL')) {
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: theme.FAIL_BG } };
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: theme.FAIL_FONT } };
  } else if (upper.includes('SKIP')) {
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: theme.SKIPPED_BG } };
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: theme.SKIPPED_FONT } };
  } else {
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: theme.PENDING_BG } };
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: theme.PENDING_FONT } };
  }
  cell.alignment = { horizontal: 'center', vertical: 'middle' };
}

function styleHeaderRow(headerRow, theme = EXCEL_THEME) {
  headerRow.height = 30;
  headerRow.eachCell((cell) => {
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: theme.HEADER_BG } };
    cell.font = { name: 'Calibri', size: 11, bold: true, color: { argb: theme.HEADER_FONT } };
    cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    cell.border = {
      top: { style: 'thin', color: { argb: theme.BORDER_COLOR } },
      bottom: { style: 'medium', color: { argb: theme.HEADER_BG } },
      left: { style: 'thin', color: { argb: theme.BORDER_COLOR } },
      right: { style: 'thin', color: { argb: theme.BORDER_COLOR } },
    };
  });
}

function styleDataRow(row, rowIdx, status, theme = EXCEL_THEME) {
  row.height = 60;
  const isZebra = rowIdx % 2 === 1;
  row.eachCell((cell, colNumber) => {
    cell.font = { name: 'Calibri', size: 10 };
    cell.alignment = {
      vertical: 'top',
      horizontal: [COL_INDEX.ID, COL_INDEX.PRIORITY, COL_INDEX.STATUS, COL_INDEX.DURATION, COL_INDEX.DATE].includes(colNumber)
        ? 'center'
        : 'left',
      wrapText: true,
    };
    if (isZebra) {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: theme.ZEBRA_BG } };
    }
    cell.border = {
      top: { style: 'thin', color: { argb: theme.BORDER_COLOR } },
      bottom: { style: 'thin', color: { argb: theme.BORDER_COLOR } },
      left: { style: 'thin', color: { argb: theme.BORDER_COLOR } },
      right: { style: 'thin', color: { argb: theme.BORDER_COLOR } },
    };
  });
  applyStatusCellStyle(row.getCell(COL_INDEX.STATUS), status, theme);
}

// ════════════════════════════════════════════════════════════════════════════
// SUMMARY RECALCULATION (WITH EXECUTION DURATION ROLLUP)
// ════════════════════════════════════════════════════════════════════════════

function recalculateSummary(wb, executionDate, suiteDurationMs = null) {
  const catStats = {};
  let grandTotal = 0;
  let grandPass = 0;
  let grandFail = 0;
  let grandPending = 0;
  let grandDurationMs = 0;

  for (const tabName of TAB_NAMES) {
    const sheet = wb.getWorksheet(tabName);
    let total = 0;
    let passed = 0;
    let failed = 0;
    let pending = 0;
    let durationMs = 0;

    if (sheet) {
      sheet.eachRow((row, rowNumber) => {
        if (rowNumber === 1) return;
        const id = cellText(row.getCell(COL_INDEX.ID));
        if (!id) return;

        total++;
        const st = cellText(row.getCell(COL_INDEX.STATUS)).toUpperCase();
        if (st.includes('PASS')) passed++;
        else if (st.includes('FAIL')) failed++;
        else pending++;

        durationMs += parseDurationToMs(cellText(row.getCell(COL_INDEX.DURATION)));
      });
    }

    catStats[tabName] = { total, passed, failed, pending, durationMs };
    grandTotal += total;
    grandPass += passed;
    grandFail += failed;
    grandPending += pending;
    grandDurationMs += durationMs;
  }

  const effectiveTotalDurationMs =
    suiteDurationMs !== null && suiteDurationMs !== undefined ? suiteDurationMs : grandDurationMs;

  const summarySheet = wb.getWorksheet('Summary');
  if (summarySheet) {
    if (executionDate) {
      summarySheet.getCell('C8').value = executionDate;
    }
    summarySheet.getCell('C10').value =
      effectiveTotalDurationMs > 0 ? formatDuration(effectiveTotalDurationMs) : 'Not yet executed';

    let catRow = 15; // Header banner at 13, column headers at 14, data starts at 15
    for (const tabName of TAB_NAMES) {
      const s = catStats[tabName];
      const passRate = s.total > 0 ? `${Math.round((s.passed / s.total) * 100)}%` : '0%';

      summarySheet.getCell(`B${catRow}`).value = tabName;
      summarySheet.getCell(`C${catRow}`).value = s.total;
      summarySheet.getCell(`D${catRow}`).value = s.passed;
      summarySheet.getCell(`E${catRow}`).value = s.failed;
      summarySheet.getCell(`F${catRow}`).value = s.pending;
      summarySheet.getCell(`G${catRow}`).value = passRate;
      summarySheet.getCell(`H${catRow}`).value = s.durationMs > 0 ? formatDuration(s.durationMs) : '—';

      ['C', 'D', 'E', 'F', 'G', 'H'].forEach((col) => {
        summarySheet.getCell(`${col}${catRow}`).alignment = { horizontal: 'center', vertical: 'middle' };
      });
      summarySheet.getCell(`B${catRow}`).alignment = { horizontal: 'left', vertical: 'middle' };
      catRow++;
    }

    const totalRate = grandTotal > 0 ? `${Math.round((grandPass / grandTotal) * 100)}%` : '0%';
    summarySheet.getCell(`B${catRow}`).value = 'GRAND TOTAL';
    summarySheet.getCell(`C${catRow}`).value = grandTotal;
    summarySheet.getCell(`D${catRow}`).value = grandPass;
    summarySheet.getCell(`E${catRow}`).value = grandFail;
    summarySheet.getCell(`F${catRow}`).value = grandPending;
    summarySheet.getCell(`G${catRow}`).value = totalRate;
    summarySheet.getCell(`H${catRow}`).value = grandDurationMs > 0 ? formatDuration(grandDurationMs) : '—';

    ['B', 'C', 'D', 'E', 'F', 'G', 'H'].forEach((col) => {
      const cell = summarySheet.getCell(`${col}${catRow}`);
      cell.font = { name: 'Calibri', size: 11, bold: true };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_THEME.TOTAL_ROW_BG } };
      cell.alignment = { horizontal: col === 'B' ? 'left' : 'center', vertical: 'middle' };
    });
  }

  return {
    categories: catStats,
    total: grandTotal,
    passed: grandPass,
    failed: grandFail,
    pending: grandPending,
    passRate: grandTotal > 0 ? `${Math.round((grandPass / grandTotal) * 100)}%` : '0%',
    totalDurationMs: effectiveTotalDurationMs,
    totalDurationFormatted: formatDuration(effectiveTotalDurationMs),
  };
}

// ════════════════════════════════════════════════════════════════════════════
// WORKBOOK CREATION & LIVE EXECUTION UPDATER
// ════════════════════════════════════════════════════════════════════════════

function buildCaseStudiesWorkbook(executionDate = getISTExecutionDate()) {
  const wb = new ExcelJS.Workbook();
  wb.creator = SUMMARY_META.qaEngineer;
  wb.lastModifiedBy = SUMMARY_META.qaEngineer;
  wb.created = new Date();
  wb.modified = new Date();

  const summary = wb.addWorksheet('Summary', { views: [{ showGridLines: true }] });
  summary.columns = [
    { header: '', key: 'c1', width: 4 },
    { header: '', key: 'c2', width: 30 },
    { header: '', key: 'c3', width: 15 },
    { header: '', key: 'c4', width: 13 },
    { header: '', key: 'c5', width: 13 },
    { header: '', key: 'c6', width: 13 },
    { header: '', key: 'c7', width: 16 },
    { header: '', key: 'c8', width: 20 },
  ];

  // Title Banner
  summary.mergeCells('B2:H2');
  const titleCell = summary.getCell('B2');
  titleCell.value = SUMMARY_META.title;
  titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_THEME.HEADER_BG } };
  titleCell.font = { name: 'Calibri', size: 13, bold: true, color: { argb: EXCEL_THEME.HEADER_FONT } };
  titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
  summary.getRow(2).height = 36;

  // Metadata Block (Rows 4..10; C8 = Execution Date, C10 = Total Suite Execution Duration)
  const metaRows = [
    ['Test Suite', SUMMARY_META.testSuite],
    ['Module & Branch', SUMMARY_META.module],
    ['Automation Framework', SUMMARY_META.framework],
    ['QA Engineer', SUMMARY_META.qaEngineer],
    ['Last Execution Date & Time', executionDate],
    ['Environment', SUMMARY_META.environment],
    ['Total Suite Execution Duration', 'Not yet executed'],
  ];

  metaRows.forEach((pair, idx) => {
    const r = 4 + idx;
    const labelCell = summary.getCell(`B${r}`);
    labelCell.value = pair[0];
    labelCell.font = { name: 'Calibri', size: 10, bold: true };
    labelCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_THEME.META_LABEL_BG } };
    labelCell.border = {
      top: { style: 'thin', color: { argb: EXCEL_THEME.BORDER_COLOR } },
      bottom: { style: 'thin', color: { argb: EXCEL_THEME.BORDER_COLOR } },
      left: { style: 'thin', color: { argb: EXCEL_THEME.BORDER_COLOR } },
      right: { style: 'thin', color: { argb: EXCEL_THEME.BORDER_COLOR } },
    };
    summary.mergeCells(`C${r}:H${r}`);
    const valCell = summary.getCell(`C${r}`);
    valCell.value = pair[1];
    valCell.font = { name: 'Calibri', size: 10 };
    valCell.border = labelCell.border;
    summary.getRow(r).height = 22;
  });

  // Category Breakdown Header
  summary.mergeCells('B13:H13');
  const banner = summary.getCell('B13');
  banner.value = 'TEST EXECUTION SUMMARY BY CATEGORY';
  banner.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_THEME.SUMMARY_BG } };
  banner.font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FFFFFFFF' } };
  banner.alignment = { horizontal: 'center', vertical: 'middle' };
  summary.getRow(13).height = 26;

  const headers = [
    ['B', 'Test Category / Tab'],
    ['C', 'Total Tests'],
    ['D', 'Passed'],
    ['E', 'Failed'],
    ['F', 'Pending'],
    ['G', 'Pass Rate (%)'],
    ['H', 'Total Duration'],
  ];
  summary.getRow(14).height = 24;
  for (const [col, label] of headers) {
    const cell = summary.getCell(`${col}14`);
    cell.value = label;
    cell.font = { name: 'Calibri', size: 10, bold: true };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: EXCEL_THEME.SUBHEADER_BG } };
    cell.alignment = { horizontal: 'center', vertical: 'middle' };
    cell.border = {
      top: { style: 'thin', color: { argb: EXCEL_THEME.BORDER_COLOR } },
      bottom: { style: 'thin', color: { argb: EXCEL_THEME.BORDER_COLOR } },
      left: { style: 'thin', color: { argb: EXCEL_THEME.BORDER_COLOR } },
      right: { style: 'thin', color: { argb: EXCEL_THEME.BORDER_COLOR } },
    };
  }

  // Build each category tab
  for (const tabName of TAB_NAMES) {
    const ws = wb.addWorksheet(tabName, { views: [{ showGridLines: true, state: 'frozen', ySplit: 1 }] });
    ws.columns = TEST_CASE_COLUMNS;
    styleHeaderRow(ws.getRow(1));

    const cases = CASE_STUDIES_TEST_CASES[tabName] || [];
    cases.forEach((tc, idx) => {
      const status = String(tc.status || 'PENDING').toUpperCase();
      const row = ws.addRow({
        id: tc.id,
        description: tc.description,
        preconditions: tc.preconditions,
        steps: tc.steps,
        expected: tc.expected,
        actual: tc.actual || '',
        priority: tc.priority || 'Medium',
        status,
        duration: tc.duration || '—',
        date: tc.date || '—',
        remarks: tc.remarks || '',
      });
      styleDataRow(row, idx, status);
    });
  }

  recalculateSummary(wb, executionDate, 0);
  return wb;
}

async function initCaseStudiesExcel(options = {}) {
  const filePath = options.filePath || CASE_STUDIES_EXCEL_PATH;
  const overwrite = Boolean(options.overwrite);
  const executionDate = getISTExecutionDate();

  fs.mkdirSync(path.dirname(filePath), { recursive: true });

  if (!fs.existsSync(filePath) || overwrite) {
    const wb = buildCaseStudiesWorkbook(executionDate);
    await wb.xlsx.writeFile(filePath);
    console.log(`✅ Generated Case Studies Excel workbook: ${filePath}`);
    return { filePath, created: true };
  }

  // Non-destructive sync: ensure any new test cases are appended while preserving existing PASS/FAIL/durations
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(filePath);
  let appended = 0;

  for (const tabName of TAB_NAMES) {
    let sheet = wb.getWorksheet(tabName);
    if (!sheet) {
      sheet = wb.addWorksheet(tabName, { views: [{ showGridLines: true, state: 'frozen', ySplit: 1 }] });
      sheet.columns = TEST_CASE_COLUMNS;
      styleHeaderRow(sheet.getRow(1));
    }
    const existingIds = new Set();
    sheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return;
      const id = cellText(row.getCell(COL_INDEX.ID));
      if (id) existingIds.add(id);
    });

    for (const tc of CASE_STUDIES_TEST_CASES[tabName] || []) {
      if (!existingIds.has(tc.id)) {
        const nextIdx = sheet.rowCount - 1;
        const row = sheet.addRow([
          tc.id,
          tc.description,
          tc.preconditions,
          tc.steps,
          tc.expected,
          tc.actual || '',
          tc.priority || 'Medium',
          tc.status || 'PENDING',
          tc.duration || '—',
          '—',
          tc.remarks || '',
        ]);
        styleDataRow(row, nextIdx, tc.status || 'PENDING');
        appended++;
      }
    }
  }

  recalculateSummary(wb, executionDate);
  await wb.xlsx.writeFile(filePath);
  console.log(`✅ Synced Case Studies Excel workbook (${appended} new cases added): ${filePath}`);
  return { filePath, created: false, appended };
}

/**
 * Updates test case statuses, actual results, execution duration, date, and remarks in-place,
 * then recalculates the Summary dashboard (including per-tab and total suite execution duration).
 *
 * @param {Record<string, { status: string, durationMs?: number, duration?: string, actual?: string, remarks?: string }>} results
 * @param {{ filePath?: string, suiteDurationMs?: number, executionDate?: string }} options
 */
async function updateCaseStudiesExcel(results, options = {}) {
  const filePath = options.filePath || CASE_STUDIES_EXCEL_PATH;
  const executionDate = options.executionDate || getISTExecutionDate();

  if (!fs.existsSync(filePath)) {
    await initCaseStudiesExcel({ filePath, overwrite: true });
  }

  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(filePath);

  let updatedCount = 0;

  for (const tabName of TAB_NAMES) {
    const sheet = wb.getWorksheet(tabName);
    if (!sheet) continue;

    sheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return;
      const testId = cellText(row.getCell(COL_INDEX.ID));
      if (!testId) return;

      const res = results && results[testId];
      if (!res) return;

      const status = String(res.status || 'PASS').toUpperCase();
      const durationStr =
        res.duration !== undefined
          ? String(res.duration)
          : res.durationMs !== undefined
            ? formatDuration(res.durationMs)
            : '—';

      if (res.actual !== undefined) {
        row.getCell(COL_INDEX.ACTUAL).value = res.actual;
      }

      const statusCell = row.getCell(COL_INDEX.STATUS);
      statusCell.value = status;
      applyStatusCellStyle(statusCell, status);

      const durCell = row.getCell(COL_INDEX.DURATION);
      durCell.value = durationStr;
      durCell.alignment = { horizontal: 'center', vertical: 'middle' };

      const dateCell = row.getCell(COL_INDEX.DATE);
      dateCell.value = executionDate;
      dateCell.alignment = { horizontal: 'center', vertical: 'middle' };

      if (res.remarks !== undefined) {
        row.getCell(COL_INDEX.REMARKS).value = res.remarks;
      }

      updatedCount++;
    });
  }

  const summary = recalculateSummary(wb, executionDate, options.suiteDurationMs ?? null);
  await wb.xlsx.writeFile(filePath);
  console.log(
    `✅ Updated ${updatedCount} test cases in ${path.basename(filePath)} | Pass: ${summary.passed}/${summary.total} (${summary.passRate}) | Duration: ${summary.totalDurationFormatted}`
  );
  return { filePath, updatedCount, summary };
}

async function readCaseStudiesStats(filePath = CASE_STUDIES_EXCEL_PATH) {
  if (!fs.existsSync(filePath)) return null;
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(filePath);
  return recalculateSummary(wb, null, null);
}

// ════════════════════════════════════════════════════════════════════════════
// CLI ENTRYPOINT
// ════════════════════════════════════════════════════════════════════════════

async function runCli(argv = process.argv.slice(2)) {
  if (argv.includes('--stats')) {
    const stats = await readCaseStudiesStats();
    if (!stats) {
      console.log(`⚠️ Workbook not found: ${CASE_STUDIES_EXCEL_PATH}`);
      return;
    }
    console.log(`\n📊 ${path.basename(CASE_STUDIES_EXCEL_PATH)}`);
    console.log(
      `   Total: ${stats.total} | PASS: ${stats.passed} | FAIL: ${stats.failed} | PENDING: ${stats.pending} | Pass Rate: ${stats.passRate} | Total Duration: ${stats.totalDurationFormatted}`
    );
    for (const [tab, c] of Object.entries(stats.categories)) {
      console.log(
        `   - ${tab}: ${c.passed}/${c.total} passed (fail: ${c.failed}, pending: ${c.pending}, duration: ${formatDuration(c.durationMs)})`
      );
    }
    return;
  }

  const overwrite = argv.includes('--force-status') || argv.includes('--overwrite');
  await initCaseStudiesExcel({ overwrite });
}

if (require.main === module) {
  runCli().catch((err) => {
    console.error('❌ Case Studies Excel operation failed:', err);
    process.exit(1);
  });
}

module.exports = {
  CASE_STUDIES_EXCEL_PATH,
  TAB_NAMES,
  TEST_CASE_COLUMNS,
  CASE_STUDIES_TEST_CASES,
  getISTExecutionDate,
  formatDuration,
  parseDurationToMs,
  initCaseStudiesExcel,
  updateCaseStudiesExcel,
  readCaseStudiesStats,
};
