# Comprehensive Master Sheet - Test Cases Summary

## Overview
A unified **"CRM Master Test Cases"** sheet has been successfully created in the Excel workbook that consolidates all 53 Case Studies test cases, including 13 new Link Expiry test cases.

**File Location:** `/Users/vivek/Documents/workspace/Playwright Automation/modules/06_case_studies/Vedak_CRM_Case_Studies_TestCases.xlsx`

**Backup Location:** `/Users/vivek/Documents/workspace/Playwright Automation/modules/06_case_studies/Vedak_CRM_Case_Studies_TestCases_BACKUP.xlsx`

---

## Master Sheet Structure

### 1. Summary Dashboard (Top Section)
The master sheet includes a professional summary dashboard with:

#### Key Metrics Display
- **Total Test Cases:** 53
- **Link Expiry Tests:** 13 (clearly marked with ✓ YES)
- **Critical Tests (Major):** 15
- **High Priority (Functionality):** 15
- **Medium Priority (Minor):** 5
- **Medium Priority (Edge):** 10
- **High Priority (UI):** 8

#### Execution Status Summary
- **Passed:** 0 (to be updated after execution)
- **Failed:** 0 (to be updated after execution)
- **Pending:** 53 (initial state)

---

## Test Cases Included

### By Category (Organized in Master Sheet)

#### 1. **MAJOR TESTS** (15 total)
   - **TC-CS-MAJ-01** to **TC-CS-MAJ-15**
   - New Link Expiry Tests:
     - **TC-CS-MAJ-11:** Verify "Link expires" dropdown displays all 4 options
     - **TC-CS-MAJ-12:** Create share link with "In 7 days" expiry
     - **TC-CS-MAJ-13:** Create share link with "In 30 days" expiry
     - **TC-CS-MAJ-14:** Create share link with "In 90 days" expiry
     - **TC-CS-MAJ-15:** Create share link with "Never" expiry

#### 2. **FUNCTIONALITY TESTS** (15 total)
   - **TC-CS-FUNC-01** to **TC-CS-FUNC-15**
   - New Link Expiry Tests:
     - **TC-CS-FUNC-11:** Verify expiry dropdown default state
     - **TC-CS-FUNC-12:** Verify selecting "In 7 days" updates dropdown
     - **TC-CS-FUNC-13:** Verify selecting "In 30 days" updates dropdown
     - **TC-CS-FUNC-14:** Verify selecting "In 90 days" updates dropdown
     - **TC-CS-FUNC-15:** Verify selecting "Never" updates dropdown

#### 3. **MINOR TESTS** (5 total)
   - **TC-CS-MIN-01** to **TC-CS-MIN-05**

#### 4. **EDGE CASES** (10 total)
   - **TC-CS-EDGE-01** to **TC-CS-EDGE-10**
   - New Link Expiry Tests:
     - **TC-CS-EDGE-08:** Verify expiry dropdown behavior on dialog reopen
     - **TC-CS-EDGE-09:** Verify changing expiry doesn't affect other settings
     - **TC-CS-EDGE-10:** Verify "Never" expiry creates non-expiring link

#### 5. **UI TESTS** (8 total)
   - **TC-CS-UI-01** to **TC-CS-UI-08**

---

## Master Sheet Columns

Each test case row contains the following columns:

| Column | Description |
|--------|-------------|
| **Test ID** | Unique identifier (e.g., TC-CS-MAJ-11) |
| **Type** | Category (Major, Functionality, Minor, Edge Case, UI Test) |
| **Priority** | Critical, High, or Medium |
| **Is Link Expiry?** | Marked as "✓ YES" for Link Expiry tests, "No" for others |
| **Scenario / Description** | Complete test scenario description |
| **Pre-conditions** | Prerequisites for test execution |
| **Test Steps** | Detailed step-by-step test execution instructions |
| **Expected Result** | Expected outcome of the test |
| **Actual Result** | Actual result (populated after execution) |
| **Status** | Pending, PASS, or FAIL |
| **Duration (ms)** | Test execution time in milliseconds |
| **Execution Date** | Date and time of test execution (IST) |
| **Remarks** | Additional notes and observations |

---

## Link Expiry Tests Identification

Link Expiry test cases are **clearly marked** in two ways:

### 1. ID Prefix Pattern
Test cases with these ID patterns are Link Expiry related:
- **TC-CS-MAJ-11 to TC-CS-MAJ-15** (5 tests)
- **TC-CS-FUNC-11 to TC-CS-FUNC-15** (5 tests)
- **TC-CS-EDGE-08 to TC-CS-EDGE-10** (3 tests)

### 2. Visual Indication in Master Sheet
- **"Is Link Expiry?"** column shows **"✓ YES"** for Link Expiry tests
- **Color Coding:** Link Expiry tests are highlighted with light coral background
- **Font Styling:** Link Expiry test rows use bold text for emphasis

---

## Link Expiry Test Scenarios

### Expiry Options Tested (4 scenarios)

| Expiry Option | Days | Test Cases | Purpose |
|---|---|---|---|
| **In 7 days** | 7 | MAJ-12, FUNC-12 | Verify 7-day expiration |
| **In 30 days** | 30 | MAJ-13, FUNC-13 | Verify 30-day expiration |
| **In 90 days** | 90 | MAJ-14, FUNC-14 | Verify 90-day expiration |
| **Never** | null | MAJ-15, FUNC-15, EDGE-10 | Verify indefinite link |

### Edge Cases for Link Expiry

| Test ID | Scenario |
|---------|----------|
| **TC-CS-EDGE-08** | Dialog reopen behavior |
| **TC-CS-EDGE-09** | Settings independence |
| **TC-CS-EDGE-10** | "Never" expiry behavior |

---

## Color Coding for Test Types

The master sheet uses color coding for quick visual identification:

| Test Type | Background Color | Font Color | Hex Code |
|-----------|-----------------|-----------|----------|
| **Major Tests** | Gold | Dark Orange | FFE699 |
| **Functionality** | Green | Dark Green | C6E0B4 |
| **Minor Tests** | Blue | Dark Blue | BDD7EE |
| **Edge Cases** | Orange | Dark Orange | F4B084 |
| **UI Tests** | Light Green | Dark Green | E2EFDA |
| **Link Expiry** | Light Coral | Red | F8CBAD |

---

## Features of the Master Sheet

✅ **Comprehensive Consolidation**
   - All 53 test cases in a single sheet
   - 13 Link Expiry tests clearly identified
   - Easy to navigate and reference

✅ **Summary Dashboard**
   - Total test count metrics
   - Category breakdown
   - Execution status overview

✅ **Execution Tracking**
   - Status column (Pending, PASS, FAIL)
   - Duration tracking in milliseconds
   - Execution date/time stamps
   - Remarks for detailed feedback

✅ **Easy Filtering and Sorting**
   - Frozen header row for navigation
   - Type-based organization
   - Priority-based sorting capability
   - Link Expiry filter ("Is Link Expiry?" column)

✅ **Professional Formatting**
   - Color-coded test types
   - Bold headers
   - Wrapped text for readability
   - Appropriate column widths
   - Clear visual hierarchy

✅ **Backup Capability**
   - Original file backed up as `Vedak_CRM_Case_Studies_TestCases_BACKUP.xlsx`
   - Original category sheets preserved for reference

---

## How to Use the Master Sheet

### 1. **Filter by Link Expiry Tests**
   - Click the filter dropdown on "Is Link Expiry?" column
   - Select "✓ YES" to show only Link Expiry tests
   - Result: Shows all 13 Link Expiry test cases

### 2. **Filter by Test Type**
   - Click the filter dropdown on "Type" column
   - Select desired type (Major, Functionality, etc.)
   - Result: Shows all tests of that category

### 3. **Filter by Priority**
   - Click the filter dropdown on "Priority" column
   - Select Critical, High, or Medium
   - Result: Shows all tests of that priority

### 4. **Track Execution Status**
   - Review "Status" column (Pending → PASS/FAIL)
   - Check "Duration" for performance metrics
   - Review "Remarks" for details

### 5. **Sort and Search**
   - Use Excel's sort functionality for any column
   - Use Ctrl+F to search for specific test IDs
   - Sort by Type, Priority, Status, or Execution Date

---

## Original Sheets Preserved

The original category sheets are still available as reference:
- ✓ **Major Tests** - Original 15 tests
- ✓ **Functionality Tests** - Original 15 tests
- ✓ **Minor Tests** - Original 5 tests
- ✓ **Edge Cases** - Original 10 tests
- ✓ **UI Tests** - Original 8 tests
- ✓ **Summary** - Original summary sheet

**New Sheet Added:**
- ✓ **CRM Master Test Cases** - Consolidated view of all 53 tests

---

## Information Required from You

To complete the full setup and tracking, please provide:

### 1. **Test Environment Configuration**
   - CRM URL for testing (default: http://localhost:5174)
   - Client Portal URL (default: http://localhost:5175)
   - Client member credentials (default: m1@democlient.com)
   - Any other environment-specific variables

### 2. **Test Execution Schedule**
   - When should tests be executed?
   - How often should they be run?
   - Should results be tracked in this sheet?

### 3. **Failure Handling Process**
   - How should failed tests be reported?
   - Should failed tests be re-executed?
   - Any specific retry logic needed?

### 4. **Reporting Requirements**
   - Should summary metrics be updated automatically?
   - Do you need email notifications for failures?
   - Any specific reporting format or frequency?

### 5. **Link Expiry Testing Specifics**
   - Should Link Expiry tests run with actual backend?
   - Any specific database verification needed?
   - Should client portal access be verified?

### 6. **Performance Benchmarks**
   - Expected duration for test execution?
   - Performance thresholds for each test?
   - Should duration be tracked?

---

## Running Tests and Updating Master Sheet

### Command to Execute All Tests
```bash
npm run test:case-studies
```

### Command to Generate HTML Report
```bash
npx playwright test --project=case-studies --reporter=html
```

### Command to View Stats
```bash
npm run stats:case-studies-excel
```

### Updating Master Sheet After Execution
Once tests are executed, the following data should be updated in the Master sheet:
1. **Status** column → PASS or FAIL
2. **Duration (ms)** column → Actual execution time
3. **Execution Date** column → Date/Time of execution
4. **Actual Result** column → Observed result
5. **Remarks** column → Any notes from execution

---

## Summary Statistics

| Metric | Count |
|--------|-------|
| **Total Test Cases** | 53 |
| **Link Expiry Tests** | 13 |
| **Major Tests** | 15 |
| **Functionality Tests** | 15 |
| **Minor Tests** | 5 |
| **Edge Cases** | 10 |
| **UI Tests** | 8 |
| **Critical Priority** | 15 |
| **High Priority** | 23 |
| **Medium Priority** | 15 |

---

## Next Steps

1. ✅ Master sheet created with all 53 test cases
2. ✅ Link Expiry tests clearly identified and marked
3. ✅ Execution tracking columns added
4. ✅ Color coding for easy navigation
5. ⏳ **Execute tests** using `npm run test:case-studies`
6. ⏳ **Update Status column** with PASS/FAIL results
7. ⏳ **Track Duration** for performance analysis
8. ⏳ **Document Remarks** for any issues found
9. 📊 **Generate summary reports** using stats command

---

## Support & Questions

**File Structure:**
- Excel File: `Vedak_CRM_Case_Studies_TestCases.xlsx`
- Sheets: 6 (Original) + 1 (Master)
- Total Test Cases: 53 (40 original + 13 Link Expiry)

**Key Identifiers:**
- Link Expiry Tests: Look for "✓ YES" in "Is Link Expiry?" column
- Or search for IDs: TC-CS-MAJ-11/12/13/14/15, TC-CS-FUNC-11/12/13/14/15, TC-CS-EDGE-08/09/10

**Color Reference:**
- Light Coral Background = Link Expiry Test
- Bold Text = Link Expiry Test
- Filter "Is Link Expiry?" column for quick access

---

**Document Generated:** November 18, 2026, 13:42 IST  
**Master Sheet Status:** Ready for Use  
**Last Updated:** As per test execution schedule
