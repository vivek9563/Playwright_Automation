/**
 * CREATE COMPREHENSIVE MASTER SHEET FOR ALL CASE STUDIES TEST CASES
 * 
 * This script consolidates all 53 test cases (including 13 Link Expiry cases)
 * into a single "CRM Case Study Master Test Cases" sheet with:
 * - Summary dashboard with metrics
 * - All test cases organized by type (Major, Functionality, Minor, Edge, UI)
 * - Execution tracking columns (Status, Duration, Actual Result, Remarks, Date)
 * - Link Expiry cases clearly identified by ID prefix
 * - Color coding for test types and priorities
 * - Filtering and sorting capabilities
 */

'use strict';

const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');

const EXCEL_PATH = path.join(__dirname, '../../modules/06_case_studies/Vedak_CRM_Case_Studies_TestCases.xlsx');
const BACKUP_PATH = path.join(__dirname, '../../modules/06_case_studies/Vedak_CRM_Case_Studies_TestCases_BACKUP.xlsx');

// Color codes for different test types
const COLORS = {
  MAJOR: 'FFE699',      // Gold background
  FUNCTIONALITY: 'C6E0B4', // Green
  MINOR: 'BDD7EE',      // Blue
  EDGE: 'F4B084',       // Orange
  UI: 'E2EFDA',         // Light green
  LINK_EXPIRY: 'F8CBAD', // Light coral for Link Expiry
};

const FONT_COLORS = {
  MAJOR: 'C65911',
  FUNCTIONALITY: '375623',
  MINOR: '203864',
  EDGE: 'C65911',
  UI: '548235',
  LINK_EXPIRY: 'C00000',
};

const TEST_TYPES = {
  'TC-CS-MAJ': 'Major',
  'TC-CS-FUNC': 'Functionality',
  'TC-CS-MIN': 'Minor',
  'TC-CS-EDGE': 'Edge Case',
  'TC-CS-UI': 'UI Test',
};

// Determine test type from ID
function getTestType(tcId) {
  for (const [prefix, type] of Object.entries(TEST_TYPES)) {
    if (tcId.startsWith(prefix)) return type;
  }
  return 'Unknown';
}

// Check if test case is Link Expiry related
function isLinkExpiry(tcId) {
  const num = parseInt(tcId.split('-')[3]);
  return ((tcId.startsWith('TC-CS-MAJ') && num >= 11 && num <= 15) ||
          (tcId.startsWith('TC-CS-FUNC') && num >= 11 && num <= 15) ||
          (tcId.startsWith('TC-CS-EDGE') && num >= 8 && num <= 10));
}

// Get priority from test type
function getPriority(tcId, testType) {
  if (testType === 'Major') return 'Critical';
  if (testType === 'Functionality') return 'High';
  if (testType === 'Edge Case') return 'Medium';
  if (testType === 'Minor') return 'Medium';
  if (testType === 'UI Test') return 'High';
  return 'High';
}

async function createMasterSheet() {
  try {
    console.log('📖 Reading existing Excel file...');
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(EXCEL_PATH);

    // ════════════════════════════════════════════════════════════════════════
    // EXTRACT ALL TEST CASES FROM EXISTING SHEETS
    // ════════════════════════════════════════════════════════════════════════
    console.log('📚 Extracting test cases from all sheets...');

    const allTestCases = [];
    const sheetNames = ['Major Tests', 'Functionality Tests', 'Minor Tests', 'Edge Cases', 'UI Tests'];

    for (const sheetName of sheetNames) {
      const sheet = workbook.getWorksheet(sheetName);
      if (!sheet) continue;

      sheet.eachRow((row, rowNumber) => {
        if (rowNumber === 1) return; // Skip header

        const tcId = row.values[2];
        const scenario = row.values[3];
        const preconditions = row.values[4];
        const steps = row.values[5];
        const expected = row.values[6];
        const actual = row.values[7];
        const priority = row.values[8];
        const status = row.values[9];
        const duration = row.values[10];
        const executionDate = row.values[11];
        const remarks = row.values[12];

        if (tcId) {
          allTestCases.push({
            tcId,
            scenario,
            preconditions,
            steps,
            expected,
            actual: actual || '',
            priority: priority || getPriority(tcId, getTestType(tcId)),
            testType: getTestType(tcId),
            status: status || 'Pending',
            duration: duration || '',
            executionDate: executionDate || '',
            remarks: remarks || '',
            isLinkExpiry: isLinkExpiry(tcId),
            originalSheet: sheetName,
          });
        }
      });
    }

    console.log(`✓ Extracted ${allTestCases.length} test cases`);

    // Sort by test type priority, then by ID
    const typeOrder = { 'Major': 0, 'Functionality': 1, 'UI Test': 2, 'Minor': 3, 'Edge Case': 4 };
    allTestCases.sort((a, b) => {
      const typeCompare = (typeOrder[a.testType] || 999) - (typeOrder[b.testType] || 999);
      if (typeCompare !== 0) return typeCompare;
      return a.tcId.localeCompare(b.tcId);
    });

    // ════════════════════════════════════════════════════════════════════════
    // CREATE NEW MASTER SHEET
    // ════════════════════════════════════════════════════════════════════════
    console.log('\n📝 Creating master sheet...');

    // Remove old master sheet if exists
    if (workbook.getWorksheet('CRM Master Test Cases')) {
      workbook.removeWorksheet('CRM Master Test Cases');
    }

    const masterSheet = workbook.addWorksheet('CRM Master Test Cases', { 
      state: 'visible',
      tabColor: 'FF0000'
    });

    // ════════════════════════════════════════════════════════════════════════
    // ADD SUMMARY DASHBOARD
    // ════════════════════════════════════════════════════════════════════════
    console.log('📊 Adding summary dashboard...');

    // Title
    masterSheet.mergeCells('A1:L1');
    const titleCell = masterSheet.getCell('A1');
    titleCell.value = '🎯 CRM CASE STUDIES - COMPREHENSIVE TEST MASTER SHEET';
    titleCell.font = { size: 14, bold: true, color: { argb: 'FFFFFFFF' } };
    titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1F4E78' } };
    titleCell.alignment = { horizontal: 'center', vertical: 'center', wrapText: true };
    masterSheet.getRow(1).height = 25;

    // Subtitle with date
    masterSheet.mergeCells('A2:L2');
    const subtitleCell = masterSheet.getCell('A2');
    subtitleCell.value = `Generated: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST`;
    subtitleCell.font = { size: 10, italic: true, color: { argb: 'FF666666' } };
    subtitleCell.alignment = { horizontal: 'center' };
    let currentRow = 4;

    // Summary metrics
    const totalTests = allTestCases.length;
    const majorCount = allTestCases.filter(t => t.testType === 'Major').length;
    const funcCount = allTestCases.filter(t => t.testType === 'Functionality').length;
    const minorCount = allTestCases.filter(t => t.testType === 'Minor').length;
    const edgeCount = allTestCases.filter(t => t.testType === 'Edge Case').length;
    const uiCount = allTestCases.filter(t => t.testType === 'UI Test').length;
    const linkExpiryCount = allTestCases.filter(t => t.isLinkExpiry).length;
    const passCount = allTestCases.filter(t => t.status === 'PASS').length;
    const failCount = allTestCases.filter(t => t.status === 'FAIL').length;
    const pendingCount = allTestCases.filter(t => t.status === 'Pending' || !t.status).length;

    // Summary boxes
    const summaryData = [
      { label: 'Total Test Cases', value: totalTests, bgColor: 'FF4472C4', textColor: 'FFFFFFFF' },
      { label: 'Link Expiry Tests', value: linkExpiryCount, bgColor: 'FFF8CBAD', textColor: 'FFC00000' },
      { label: 'Critical (Major)', value: majorCount, bgColor: 'FFFFE699', textColor: 'FFC65911' },
      { label: 'High (Functionality)', value: funcCount, bgColor: 'FFC6E0B4', textColor: 'FF375623' },
    ];

    // Row 4-5: Summary metrics
    for (let i = 0; i < summaryData.length; i++) {
      const colStart = String.fromCharCode(65 + (i * 3)); // A, D, G, J
      const colEnd = String.fromCharCode(65 + (i * 3) + 1);

      masterSheet.mergeCells(`${colStart}${currentRow}:${colEnd}${currentRow}`);
      const cell = masterSheet.getCell(`${colStart}${currentRow}`);
      cell.value = summaryData[i].label;
      cell.font = { size: 10, bold: true, color: { argb: summaryData[i].textColor } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: summaryData[i].bgColor } };
      cell.alignment = { horizontal: 'center', vertical: 'center' };

      masterSheet.mergeCells(`${colStart}${currentRow + 1}:${colEnd}${currentRow + 1}`);
      const valueCell = masterSheet.getCell(`${colStart}${currentRow + 1}`);
      valueCell.value = summaryData[i].value;
      valueCell.font = { size: 16, bold: true, color: { argb: summaryData[i].textColor } };
      valueCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: summaryData[i].bgColor } };
      valueCell.alignment = { horizontal: 'center', vertical: 'center' };
      masterSheet.getRow(currentRow + 1).height = 30;
    }

    currentRow += 3;

    // Status summary row
    masterSheet.mergeCells(`A${currentRow}:B${currentRow}`);
    masterSheet.getCell(`A${currentRow}`).value = 'Execution Status:';
    masterSheet.getCell(`A${currentRow}`).font = { bold: true };

    const statusData = [
      { label: 'Passed', count: passCount, bgColor: 'FFC6E0B4' },
      { label: 'Failed', count: failCount, bgColor: 'FFF4B084' },
      { label: 'Pending', count: pendingCount, bgColor: 'FFBDD7EE' },
    ];

    let statusCol = 'C';
    for (const status of statusData) {
      masterSheet.getCell(`${statusCol}${currentRow}`).value = `${status.label}: ${status.count}`;
      masterSheet.getCell(`${statusCol}${currentRow}`).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: status.bgColor } };
      masterSheet.getCell(`${statusCol}${currentRow}`).alignment = { horizontal: 'center' };
      statusCol = String.fromCharCode(statusCol.charCodeAt(0) + 1);
    }

    currentRow += 2;

    // ════════════════════════════════════════════════════════════════════════
    // CREATE HEADER ROW FOR TEST CASES
    // ════════════════════════════════════════════════════════════════════════
    console.log('📋 Adding test case headers...');

    const headerRow = currentRow;
    const headers = [
      'Test ID',
      'Type',
      'Priority',
      'Is Link Expiry?',
      'Scenario / Description',
      'Pre-conditions',
      'Test Steps',
      'Expected Result',
      'Actual Result',
      'Status',
      'Duration (ms)',
      'Execution Date',
      'Remarks',
    ];

    headers.forEach((header, idx) => {
      const col = String.fromCharCode(65 + idx);
      const cell = masterSheet.getCell(`${col}${headerRow}`);
      cell.value = header;
      cell.font = { bold: true, size: 11, color: { argb: 'FFFFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF203864' } };
      cell.alignment = { horizontal: 'center', vertical: 'center', wrapText: true };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
    });
    masterSheet.getRow(headerRow).height = 35;

    // ════════════════════════════════════════════════════════════════════════
    // ADD TEST CASES TO MASTER SHEET
    // ════════════════════════════════════════════════════════════════════════
    console.log('📌 Adding test cases...');

    let dataRow = headerRow + 1;
    let currentType = '';

    for (const testCase of allTestCases) {
      // Add type separator
      if (testCase.testType !== currentType) {
        currentType = testCase.testType;
        dataRow++;
      }

      const row = masterSheet.getRow(dataRow);

      // Determine colors
      const bgColor = testCase.isLinkExpiry ? COLORS.LINK_EXPIRY : COLORS[testCase.testType.toUpperCase().replace(/ /g, '_')];
      const fontColor = testCase.isLinkExpiry ? FONT_COLORS.LINK_EXPIRY : FONT_COLORS[testCase.testType.toUpperCase().replace(/ /g, '_')];

      const values = [
        testCase.tcId,
        testCase.testType,
        testCase.priority,
        testCase.isLinkExpiry ? '✓ YES' : 'No',
        testCase.scenario,
        testCase.preconditions,
        testCase.steps,
        testCase.expected,
        testCase.actual,
        testCase.status,
        testCase.duration,
        testCase.executionDate,
        testCase.remarks,
      ];

      values.forEach((value, idx) => {
        const cell = row.getCell(idx + 1);
        cell.value = value;
        cell.font = { size: 9, color: { argb: fontColor }, bold: testCase.isLinkExpiry };
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bgColor } };
        cell.alignment = { horizontal: 'left', vertical: 'top', wrapText: true };
        cell.border = {
          top: { style: 'thin', color: { argb: 'FFE0E0E0' } },
          left: { style: 'thin', color: { argb: 'FFE0E0E0' } },
          bottom: { style: 'thin', color: { argb: 'FFE0E0E0' } },
          right: { style: 'thin', color: { argb: 'FFE0E0E0' } },
        };
      });

      row.height = Math.max(20, Math.min(60, testCase.scenario.length / 30));
      dataRow++;
    }

    // ════════════════════════════════════════════════════════════════════════
    // SET COLUMN WIDTHS
    // ════════════════════════════════════════════════════════════════════════
    console.log('📐 Adjusting column widths...');

    masterSheet.columns = [
      { width: 14 }, // Test ID
      { width: 16 }, // Type
      { width: 12 }, // Priority
      { width: 16 }, // Is Link Expiry?
      { width: 50 }, // Scenario
      { width: 40 }, // Pre-conditions
      { width: 50 }, // Test Steps
      { width: 50 }, // Expected Result
      { width: 40 }, // Actual Result
      { width: 12 }, // Status
      { width: 14 }, // Duration
      { width: 18 }, // Execution Date
      { width: 30 }, // Remarks
    ];

    // ════════════════════════════════════════════════════════════════════════
    // ADD FILTERS AND FREEZE PANES
    // ════════════════════════════════════════════════════════════════════════
    console.log('🔒 Setting up filters and freeze panes...');

    // Freeze header row
    masterSheet.views = [
      { state: 'frozen', ySplit: headerRow, xSplit: 0 }
    ];

    // Add autofilter
    if (masterSheet.autoFilter) {
      masterSheet.autoFilter.from = `A${headerRow}`;
      masterSheet.autoFilter.to = `M${dataRow - 1}`;
    } else {
      try {
        masterSheet.autoFilter.from = `A${headerRow}`;
        masterSheet.autoFilter.to = `M${dataRow - 1}`;
      } catch (e) {
        console.log('⚠️  Autofilter not available, skipping...');
      }
    }

    // ════════════════════════════════════════════════════════════════════════
    // SAVE WORKBOOK
    // ════════════════════════════════════════════════════════════════════════
    console.log('\n💾 Saving workbook...');

    // Backup original
    if (fs.existsSync(EXCEL_PATH)) {
      fs.copyFileSync(EXCEL_PATH, BACKUP_PATH);
      console.log(`✓ Backup created: ${BACKUP_PATH}`);
    }

    // Save
    await workbook.xlsx.writeFile(EXCEL_PATH);

    console.log(`\n✅ SUCCESS! Master sheet created with the following:

📊 SUMMARY:
   • Total Test Cases: ${totalTests}
   • Link Expiry Tests: ${linkExpiryCount} (clearly marked with "✓ YES")
   • Major Tests: ${majorCount}
   • Functionality Tests: ${funcCount}
   • Minor Tests: ${minorCount}
   • Edge Cases: ${edgeCount}
   • UI Tests: ${uiCount}

📈 EXECUTION STATUS:
   • Passed: ${passCount}
   • Failed: ${failCount}
   • Pending: ${pendingCount}

📋 SHEET FEATURES:
   ✓ Summary dashboard with metrics
   ✓ All test cases organized by type
   ✓ Link Expiry cases highlighted and marked
   ✓ Execution tracking columns (Status, Duration, Date, Remarks)
   ✓ Color-coded by test type for easy identification
   ✓ Autofilter enabled for sorting/filtering
   ✓ Frozen header row for easy navigation
   ✓ Detailed descriptions, steps, and expected results
   ✓ Backup of original file created

📁 File: ${EXCEL_PATH}
📁 Backup: ${BACKUP_PATH}

🎯 You can now:
   1. Filter by "Link Expiry?" column to show only Link Expiry tests
   2. Sort by Type, Priority, or Status
   3. Track execution progress with Status column
   4. Review detailed test information for each case
   5. Use as single source of truth for all test cases
`);

    return true;

  } catch (error) {
    console.error('❌ Error creating master sheet:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

// Run
createMasterSheet().then(() => process.exit(0));
