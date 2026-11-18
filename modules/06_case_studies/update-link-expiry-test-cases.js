/**
 * UPDATE EXCEL WITH LINK EXPIRY TEST CASES
 * 
 * This script adds comprehensive test cases for Link Expiry functionality to the
 * Vedak_CRM_Case_Studies_TestCases.xlsx file across Major Tests, Functionality Tests,
 * and Edge Cases sheets.
 */

'use strict';

const ExcelJS = require('exceljs');
const path = require('path');

const EXCEL_PATH = path.join(__dirname, 'Vedak_CRM_Case_Studies_TestCases.xlsx');

const NEW_MAJOR_TESTS = [
  {
    id: 'TC-CS-MAJ-11',
    scenario: 'Verify "Link expires" dropdown displays all 4 expiry options',
    preconditions: `1. User is logged in and viewing Case Studies.
2. A collection is saved and visible in "Saved collections" tab.
3. Share dialog is ready to open.`,
    steps: `1. Navigate to Saved collections tab.
2. Click Share button on a saved collection.
3. Ensure "Selected client members" access mode is set.
4. Select a client member (e.g., m1@democlient.com).
5. Click "Link expires" dropdown.
6. Verify all 4 options are visible and selectable.`,
    expected: `All 4 expiry options render correctly:
- In 7 days
- In 30 days
- In 90 days
- Never
No duplicate or missing options.`,
    priority: 'Critical',
  },
  {
    id: 'TC-CS-MAJ-12',
    scenario: 'Create share link with expiry "In 7 days" and verify URL generation',
    preconditions: `1. Share dialog is open with "Selected client members" mode.
2. m1@democlient.com is selected as recipient.
3. User can click "Link expires" dropdown.`,
    steps: `1. Click "Link expires" dropdown.
2. Select "In 7 days".
3. Click "Create saved link".
4. Verify "Share link created" toast appears.
5. Verify "Your link is ready." text displays.
6. Verify Share link URL contains /casebook/share/ and is non-empty.
7. Verify "Copy" button is functional.`,
    expected: `POST /api/crm/case-studies/shares succeeds with expiryDays=7.
Valid share URL is returned and stored.
Toast notification confirms link creation.
URL is unique and copyable.`,
    priority: 'Critical',
  },
  {
    id: 'TC-CS-MAJ-13',
    scenario: 'Create share link with expiry "In 30 days" and verify URL generation',
    preconditions: `1. Share dialog is open with "Selected client members" mode.
2. m1@democlient.com is selected as recipient.
3. User can click "Link expires" dropdown.`,
    steps: `1. Click "Link expires" dropdown.
2. Select "In 30 days".
3. Click "Create saved link".
4. Verify "Share link created" toast appears.
5. Verify "Your link is ready." text displays.
6. Verify Share link URL contains /casebook/share/ and is non-empty.
7. Verify "Copy" button is functional.`,
    expected: `POST /api/crm/case-studies/shares succeeds with expiryDays=30.
Valid share URL is returned and stored.
Toast notification confirms link creation.
URL is unique and copyable.`,
    priority: 'Critical',
  },
  {
    id: 'TC-CS-MAJ-14',
    scenario: 'Create share link with expiry "In 90 days" and verify URL generation',
    preconditions: `1. Share dialog is open with "Selected client members" mode.
2. m1@democlient.com is selected as recipient.
3. User can click "Link expires" dropdown.`,
    steps: `1. Click "Link expires" dropdown.
2. Select "In 90 days".
3. Click "Create saved link".
4. Verify "Share link created" toast appears.
5. Verify "Your link is ready." text displays.
6. Verify Share link URL contains /casebook/share/ and is non-empty.
7. Verify "Copy" button is functional.`,
    expected: `POST /api/crm/case-studies/shares succeeds with expiryDays=90.
Valid share URL is returned and stored.
Toast notification confirms link creation.
URL is unique and copyable.`,
    priority: 'Critical',
  },
  {
    id: 'TC-CS-MAJ-15',
    scenario: 'Create share link with expiry "Never" and verify non-expiring link',
    preconditions: `1. Share dialog is open with "Selected client members" mode.
2. m1@democlient.com is selected as recipient.
3. User can click "Link expires" dropdown.`,
    steps: `1. Click "Link expires" dropdown.
2. Select "Never".
3. Click "Create saved link".
4. Verify "Share link created" toast appears.
5. Verify "Your link is ready." text displays.
6. Verify Share link URL contains /casebook/share/ and is non-empty.
7. Verify link persists indefinitely (no expiration timestamp in backend).`,
    expected: `POST /api/crm/case-studies/shares succeeds with expiryDays=null.
Valid share URL is returned and stored.
Toast notification confirms link creation.
Link persists indefinitely until manually revoked.`,
    priority: 'Critical',
  },
];

const NEW_FUNCTIONALITY_TESTS = [
  {
    id: 'TC-CS-FUNC-11',
    scenario: 'Verify expiry dropdown default value and state before selection',
    preconditions: `1. Share dialog is open.
2. Access mode and recipient are configured.
3. Expiry dropdown has not been interacted with.`,
    steps: `1. Observe "Link expires" dropdown state.
2. Verify dropdown shows a default option or placeholder.
3. Click dropdown to verify options render.
4. Close dropdown without selecting (press Escape).
5. Verify dropdown returns to initial state.`,
    expected: `Dropdown displays appropriate default state.
Options render cleanly on click.
State is preserved when dropdown is closed without selection.`,
    priority: 'High',
  },
  {
    id: 'TC-CS-FUNC-12',
    scenario: 'Verify selecting expiry "In 7 days" updates dropdown state',
    preconditions: `1. Share dialog is open with "Selected client members".
2. m1@democlient.com is selected.
3. "Link expires" dropdown is accessible.`,
    steps: `1. Click "Link expires" dropdown.
2. Select "In 7 days".
3. Verify dropdown now displays "In 7 days" as selected.
4. Verify no other expiry options are highlighted.
5. Close Share dialog and reopen.
6. Verify dropdown is reset or shows appropriate state.`,
    expected: `Selection updates dropdown display immediately.
UI state reflects "In 7 days" until link is created.
On dialog reopen, state resets or shows appropriate default.`,
    priority: 'High',
  },
  {
    id: 'TC-CS-FUNC-13',
    scenario: 'Verify selecting expiry "In 30 days" updates dropdown state',
    preconditions: `1. Share dialog is open with "Selected client members".
2. m1@democlient.com is selected.
3. "Link expires" dropdown is accessible.`,
    steps: `1. Click "Link expires" dropdown.
2. Select "In 30 days".
3. Verify dropdown now displays "In 30 days" as selected.
4. Verify no other expiry options are highlighted.
5. Close Share dialog and reopen.
6. Verify dropdown is reset or shows appropriate state.`,
    expected: `Selection updates dropdown display immediately.
UI state reflects "In 30 days" until link is created.
On dialog reopen, state resets or shows appropriate default.`,
    priority: 'High',
  },
  {
    id: 'TC-CS-FUNC-14',
    scenario: 'Verify selecting expiry "In 90 days" updates dropdown state',
    preconditions: `1. Share dialog is open with "Selected client members".
2. m1@democlient.com is selected.
3. "Link expires" dropdown is accessible.`,
    steps: `1. Click "Link expires" dropdown.
2. Select "In 90 days".
3. Verify dropdown now displays "In 90 days" as selected.
4. Verify no other expiry options are highlighted.
5. Close Share dialog and reopen.
6. Verify dropdown is reset or shows appropriate state.`,
    expected: `Selection updates dropdown display immediately.
UI state reflects "In 90 days" until link is created.
On dialog reopen, state resets or shows appropriate default.`,
    priority: 'High',
  },
  {
    id: 'TC-CS-FUNC-15',
    scenario: 'Verify selecting expiry "Never" updates dropdown state',
    preconditions: `1. Share dialog is open with "Selected client members".
2. m1@democlient.com is selected.
3. "Link expires" dropdown is accessible.`,
    steps: `1. Click "Link expires" dropdown.
2. Select "Never".
3. Verify dropdown now displays "Never" as selected.
4. Verify no other expiry options are highlighted.
5. Close Share dialog and reopen.
6. Verify dropdown is reset or shows appropriate state.`,
    expected: `Selection updates dropdown display immediately.
UI state reflects "Never" until link is created.
On dialog reopen, state resets or shows appropriate default.`,
    priority: 'High',
  },
];

const NEW_EDGE_CASES = [
  {
    id: 'TC-CS-EDGE-08',
    scenario: 'Verify expiry dropdown behavior when Share dialog is reopened',
    preconditions: `1. Share dialog was open with expiry selected.
2. Dialog was closed (via ESC or close button).
3. User is still on Saved collections tab.`,
    steps: `1. Close Share dialog (press Escape).
2. Click Share button on the same collection.
3. Verify Share dialog reopens.
4. Observe "Link expires" dropdown state.
5. Verify it shows default or appropriate state.`,
    expected: `Dialog reopens cleanly without errors.
Expiry dropdown resets to default or shows appropriate initial state.
No stale data from previous selection persists.`,
    priority: 'Medium',
  },
  {
    id: 'TC-CS-EDGE-09',
    scenario: 'Verify changing expiry time doesn\'t affect "Who can open" and recipients',
    preconditions: `1. Share dialog is open with "Selected client members" mode.
2. m1@democlient.com is selected.
3. User is about to change expiry selection.`,
    steps: `1. Note current "Who can open this link" value.
2. Note current recipient (m1@democlient.com).
3. Click "Link expires" dropdown.
4. Select a different expiry option.
5. Verify "Who can open" still shows "Selected client members".
6. Verify m1@democlient.com recipient is still selected/displayed.`,
    expected: `Changing expiry does not affect access mode or recipients.
Both settings remain stable and independent.
"Create saved link" button reflects all correct selections.`,
    priority: 'Medium',
  },
  {
    id: 'TC-CS-EDGE-10',
    scenario: 'Verify "Never" expiry creates link without expiration timestamp',
    preconditions: `1. Share dialog is open.
2. Access mode and recipient are configured.
3. Database is accessible for verification.`,
    steps: `1. Select "Never" from "Link expires" dropdown.
2. Click "Create saved link".
3. Verify "Share link created" toast.
4. Query database for the created link record.
5. Verify expiryAt/expiredAt timestamp is NULL or absent.
6. Verify link remains accessible until manually revoked.`,
    expected: `Link is created with expiryAt = NULL in database.
Backend does not auto-expire "Never" links.
Link persists indefinitely on client portal.`,
    priority: 'Medium',
  },
];

async function updateExcel() {
  try {
    console.log('📖 Reading existing Excel file...');
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(EXCEL_PATH);

    // ════════════════════════════════════════════════════════════════════════
    // UPDATE MAJOR TESTS
    // ════════════════════════════════════════════════════════════════════════
    console.log('\n📝 Adding new Major Tests (TC-CS-MAJ-11 to TC-CS-MAJ-15)...');
    const majorSheet = workbook.getWorksheet('Major Tests');
    
    for (const test of NEW_MAJOR_TESTS) {
      const row = majorSheet.addRow([
        '',
        test.id,
        test.scenario,
        test.preconditions,
        test.steps,
        test.expected,
        '',
        test.priority,
        '',
        '',
        '',
        '',
      ]);
      row.font = { size: 10 };
      row.alignment = { wrapText: true, vertical: 'top' };
      console.log(`  ✓ Added ${test.id}`);
    }

    // ════════════════════════════════════════════════════════════════════════
    // UPDATE FUNCTIONALITY TESTS
    // ════════════════════════════════════════════════════════════════════════
    console.log('\n📝 Adding new Functionality Tests (TC-CS-FUNC-11 to TC-CS-FUNC-15)...');
    const funcSheet = workbook.getWorksheet('Functionality Tests');
    
    for (const test of NEW_FUNCTIONALITY_TESTS) {
      const row = funcSheet.addRow([
        '',
        test.id,
        test.scenario,
        test.preconditions,
        test.steps,
        test.expected,
        '',
        test.priority,
        '',
        '',
        '',
        '',
      ]);
      row.font = { size: 10 };
      row.alignment = { wrapText: true, vertical: 'top' };
      console.log(`  ✓ Added ${test.id}`);
    }

    // ════════════════════════════════════════════════════════════════════════
    // UPDATE EDGE CASES
    // ════════════════════════════════════════════════════════════════════════
    console.log('\n📝 Adding new Edge Cases (TC-CS-EDGE-08 to TC-CS-EDGE-10)...');
    const edgeSheet = workbook.getWorksheet('Edge Cases');
    
    for (const test of NEW_EDGE_CASES) {
      const row = edgeSheet.addRow([
        '',
        test.id,
        test.scenario,
        test.preconditions,
        test.steps,
        test.expected,
        '',
        test.priority,
        '',
        '',
        '',
        '',
      ]);
      row.font = { size: 10 };
      row.alignment = { wrapText: true, vertical: 'top' };
      console.log(`  ✓ Added ${test.id}`);
    }

    // Auto-fit columns
    console.log('\n📐 Adjusting column widths...');
    [majorSheet, funcSheet, edgeSheet].forEach(sheet => {
      sheet.columns.forEach(column => {
        column.width = column.width < 20 ? 20 : column.width;
        if (column.width > 60) column.width = 60;
      });
    });

    // Save
    console.log('\n💾 Saving Excel file...');
    await workbook.xlsx.writeFile(EXCEL_PATH);
    
    console.log(`\n✅ SUCCESS! Excel file updated with Link Expiry test cases:`);
    console.log(`   • 5 new Major Tests (TC-CS-MAJ-11 to TC-CS-MAJ-15)`);
    console.log(`   • 5 new Functionality Tests (TC-CS-FUNC-11 to TC-CS-FUNC-15)`);
    console.log(`   • 3 new Edge Cases (TC-CS-EDGE-08 to TC-CS-EDGE-10)`);
    console.log(`   📊 Total: 13 new test cases added`);
    console.log(`\n📁 File: ${EXCEL_PATH}`);

  } catch (error) {
    console.error('❌ Error updating Excel:', error.message);
    process.exit(1);
  }
}

// Run update
updateExcel().then(() => process.exit(0));
