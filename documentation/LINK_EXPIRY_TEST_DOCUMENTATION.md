# Link Expiry Time Test Cases - Comprehensive Documentation

## Overview
This document summarizes the comprehensive test cases created for Link Expiry time selection functionality in Vedak CRM's Case Studies & Saved Collections module.

**Created:** November 18, 2026
**Module:** `modules/06_case_studies/`
**Excel File:** `Vedak_CRM_Case_Studies_TestCases.xlsx`

---

## Test Cases Summary

### Total New Test Cases: 13
- **Major Tests:** 5 (TC-CS-MAJ-11 to TC-CS-MAJ-15)
- **Functionality Tests:** 5 (TC-CS-FUNC-11 to TC-CS-FUNC-15)
- **Edge Cases:** 3 (TC-CS-EDGE-08 to TC-CS-EDGE-10)

---

## Detailed Test Cases

### MAJOR TESTS (Critical Functionality)

#### TC-CS-MAJ-11: Verify "Link expires" Dropdown Displays All 4 Expiry Options
- **Priority:** Critical
- **Scenario:** Verify "Link expires" dropdown displays all 4 expiry options
- **Pre-conditions:**
  - User is logged in and viewing Case Studies
  - A collection is saved and visible in "Saved collections" tab
  - Share dialog is ready to open
- **Test Steps:**
  1. Navigate to Saved collections tab
  2. Click Share button on a saved collection
  3. Ensure "Selected client members" access mode is set
  4. Select a client member (e.g., m1@democlient.com)
  5. Click "Link expires" dropdown
  6. Verify all 4 options are visible and selectable
- **Expected Result:**
  - All 4 expiry options render correctly:
    - In 7 days
    - In 30 days
    - In 90 days
    - Never
  - No duplicate or missing options

#### TC-CS-MAJ-12: Create Share Link with "In 7 days" Expiry
- **Priority:** Critical
- **Scenario:** Create share link with expiry "In 7 days" and verify URL generation
- **Pre-conditions:**
  - Share dialog is open with "Selected client members" mode
  - m1@democlient.com is selected as recipient
  - User can click "Link expires" dropdown
- **Test Steps:**
  1. Click "Link expires" dropdown
  2. Select "In 7 days"
  3. Click "Create saved link"
  4. Verify "Share link created" toast appears
  5. Verify "Your link is ready." text displays
  6. Verify Share link URL contains /casebook/share/ and is non-empty
  7. Verify "Copy" button is functional
- **Expected Result:**
  - POST /api/crm/case-studies/shares succeeds with expiryDays=7
  - Valid share URL is returned and stored
  - Toast notification confirms link creation
  - URL is unique and copyable

#### TC-CS-MAJ-13: Create Share Link with "In 30 days" Expiry
- **Priority:** Critical
- **Scenario:** Create share link with expiry "In 30 days" and verify URL generation
- **Expected Result:**
  - POST /api/crm/case-studies/shares succeeds with expiryDays=30
  - Valid share URL is returned and stored

#### TC-CS-MAJ-14: Create Share Link with "In 90 days" Expiry
- **Priority:** Critical
- **Scenario:** Create share link with expiry "In 90 days" and verify URL generation
- **Expected Result:**
  - POST /api/crm/case-studies/shares succeeds with expiryDays=90
  - Valid share URL is returned and stored

#### TC-CS-MAJ-15: Create Share Link with "Never" Expiry
- **Priority:** Critical
- **Scenario:** Create share link with expiry "Never" and verify non-expiring link
- **Expected Result:**
  - POST /api/crm/case-studies/shares succeeds with expiryDays=null
  - Valid share URL is returned and stored
  - Link persists indefinitely until manually revoked

---

### FUNCTIONALITY TESTS (Detailed Interactions)

#### TC-CS-FUNC-11: Verify Expiry Dropdown Default Value and State
- **Priority:** High
- **Scenario:** Verify expiry dropdown default value and state before selection
- **Pre-conditions:**
  - Share dialog is open
  - Access mode and recipient are configured
  - Expiry dropdown has not been interacted with
- **Test Steps:**
  1. Observe "Link expires" dropdown state
  2. Verify dropdown shows a default option or placeholder
  3. Click dropdown to verify options render
  4. Close dropdown without selecting (press Escape)
  5. Verify dropdown returns to initial state
- **Expected Result:**
  - Dropdown displays appropriate default state
  - Options render cleanly on click
  - State is preserved when dropdown is closed without selection

#### TC-CS-FUNC-12: Verify Selecting "In 7 days" Updates Dropdown State
- **Priority:** High
- **Scenario:** Verify selecting expiry "In 7 days" updates dropdown state
- **Expected Result:**
  - Selection updates dropdown display immediately
  - UI state reflects "In 7 days" until link is created
  - On dialog reopen, state resets or shows appropriate default

#### TC-CS-FUNC-13: Verify Selecting "In 30 days" Updates Dropdown State
- **Priority:** High
- **Expected Result:**
  - Selection updates dropdown display immediately
  - UI state reflects "In 30 days" until link is created

#### TC-CS-FUNC-14: Verify Selecting "In 90 days" Updates Dropdown State
- **Priority:** High
- **Expected Result:**
  - Selection updates dropdown display immediately
  - UI state reflects "In 90 days" until link is created

#### TC-CS-FUNC-15: Verify Selecting "Never" Updates Dropdown State
- **Priority:** High
- **Expected Result:**
  - Selection updates dropdown display immediately
  - UI state reflects "Never" until link is created

---

### EDGE CASES (Boundary Conditions)

#### TC-CS-EDGE-08: Verify Expiry Dropdown Behavior When Reopened
- **Priority:** Medium
- **Scenario:** Verify expiry dropdown behavior when Share dialog is reopened
- **Pre-conditions:**
  - Share dialog was open with expiry selected
  - Dialog was closed (via ESC or close button)
  - User is still on Saved collections tab
- **Test Steps:**
  1. Close Share dialog (press Escape)
  2. Click Share button on the same collection
  3. Verify Share dialog reopens
  4. Observe "Link expires" dropdown state
  5. Verify it shows default or appropriate state
- **Expected Result:**
  - Dialog reopens cleanly without errors
  - Expiry dropdown resets to default or shows appropriate initial state
  - No stale data from previous selection persists

#### TC-CS-EDGE-09: Verify Changing Expiry Doesn't Affect Other Settings
- **Priority:** Medium
- **Scenario:** Verify changing expiry time doesn't affect "Who can open" and recipients
- **Pre-conditions:**
  - Share dialog is open with "Selected client members" mode
  - m1@democlient.com is selected
  - User is about to change expiry selection
- **Test Steps:**
  1. Note current "Who can open this link" value
  2. Note current recipient (m1@democlient.com)
  3. Click "Link expires" dropdown
  4. Select a different expiry option
  5. Verify "Who can open" still shows "Selected client members"
  6. Verify m1@democlient.com recipient is still selected/displayed
- **Expected Result:**
  - Changing expiry does not affect access mode or recipients
  - Both settings remain stable and independent
  - "Create saved link" button reflects all correct selections

#### TC-CS-EDGE-10: Verify "Never" Expiry Creates Non-Expiring Link
- **Priority:** Medium
- **Scenario:** Verify "Never" expiry creates link without expiration timestamp
- **Pre-conditions:**
  - Share dialog is open
  - Access mode and recipient are configured
  - Database is accessible for verification
- **Test Steps:**
  1. Select "Never" from "Link expires" dropdown
  2. Click "Create saved link"
  3. Verify "Share link created" toast
  4. Query database for the created link record
  5. Verify expiryAt/expiredAt timestamp is NULL or absent
  6. Verify link remains accessible until manually revoked
- **Expected Result:**
  - Link is created with expiryAt = NULL in database
  - Backend does not auto-expire "Never" links
  - Link persists indefinitely on client portal

---

## Expiry Options Tested

| Expiry Option | Days | Test Cases | Functionality |
|---|---|---|---|
| **In 7 days** | 7 | MAJ-12, FUNC-12 | Link expires after 7 days |
| **In 30 days** | 30 | MAJ-13, FUNC-13 | Link expires after 30 days |
| **In 90 days** | 90 | MAJ-14, FUNC-14 | Link expires after 90 days |
| **Never** | null | MAJ-15, FUNC-15, EDGE-10 | Link never expires (manual revocation only) |

---

## Files Created/Modified

### New Test Files
1. **case-studies-link-expiry-tests.js** (Standalone test file - for reference)
   - Comprehensive Link Expiry tests
   - Can be run independently with proper Playwright configuration

2. **run-link-expiry-tests.js** (Test runner script)
   - Executes Link Expiry tests
   - Generates HTML reports

3. **update-link-expiry-test-cases.js** (Excel update script)
   - Updates Vedak_CRM_Case_Studies_TestCases.xlsx with test cases
   - Adds 13 new test cases across 3 sheets

### Modified Files
1. **case-studies.spec.js** (Main spec file)
   - Appended comprehensive Link Expiry tests
   - Added new test.describe.serial block: "Link Expiry Time Tests — All 4 Expiry Options"
   - Tests integrated with existing test infrastructure

2. **Vedak_CRM_Case_Studies_TestCases.xlsx** (Excel test case document)
   - **Major Tests sheet:** Added 5 new test cases (TC-CS-MAJ-11 through TC-CS-MAJ-15)
   - **Functionality Tests sheet:** Added 5 new test cases (TC-CS-FUNC-11 through TC-CS-FUNC-15)
   - **Edge Cases sheet:** Added 3 new test cases (TC-CS-EDGE-08 through TC-CS-EDGE-10)
   - All test cases include detailed descriptions, pre-conditions, steps, and expected results

---

## Running the Tests

### Option 1: Run All Case Studies Tests (Including Link Expiry Tests)
```bash
npm run test:case-studies
# or
npx playwright test --project=case-studies
```

### Option 2: Run with Environment Variables
```bash
CRM_URL=http://localhost:5174 CLIENT_MEMBER_QUERY=m1@democlient npx playwright test --project=case-studies
```

### Option 3: Generate HTML Report
```bash
npx playwright test --project=case-studies --reporter=html
# Report generated at: reports/playwright-html/index.html
```

### Option 4: Run via npm Script
```bash
npm run test:case-studies
npm run test:generate-report
npm run stats:case-studies-excel
```

---

## Test Execution Flow

1. **Setup Phase**
   - Initialize browser with saved session
   - Navigate to Case Studies page
   - Create test collection with 2-3 random case studies

2. **Dropdown Verification Phase** (TC-CS-MAJ-11)
   - Verify all 4 expiry options render correctly
   - Verify no duplicate or missing options

3. **Link Creation Phase** (TC-CS-MAJ-12 to TC-CS-MAJ-15)
   - For each expiry option ("In 7 days", "In 30 days", "In 90 days", "Never"):
     - Select expiry option from dropdown
     - Click "Create saved link"
     - Verify URL generation and toast notification
     - Store generated URL for verification

4. **Functionality Testing Phase** (TC-CS-FUNC-11 to TC-CS-FUNC-15)
   - Verify dropdown state updates correctly
   - Test state persistence and resets

5. **Edge Case Testing Phase** (TC-CS-EDGE-08 to TC-CS-EDGE-10)
   - Test dialog reopen behavior
   - Verify independence of settings
   - Verify "Never" expiry behavior

6. **Cleanup Phase**
   - Close dialogs and clean up test data
   - Generate Excel report with execution results

---

## Expected Test Results

### Success Criteria
✅ All 4 expiry options render in dropdown
✅ Each expiry option creates a valid share URL
✅ Toast notifications appear for each link creation
✅ URLs follow the format: `http://localhost:5175/casebook/share/<token>`
✅ Dialog state is managed correctly
✅ Settings are independent (changing expiry doesn't affect access mode or recipients)
✅ "Never" expiry creates links with no expiration timestamp

### Test Execution Duration
- Estimated total runtime: 5-8 minutes
- Per-test average: 20-40 seconds
- Link creation tests: 1-2 seconds each

---

## Excel Report Structure

### Summary Sheet
- Total tests created: 13
- Test categories: Major (5), Functionality (5), Edge Cases (3)
- Execution date: [Auto-populated]
- Pass/Fail status: [Auto-populated after execution]

### Major Tests Sheet
- 5 rows of test cases (TC-CS-MAJ-11 to TC-CS-MAJ-15)
- Columns: ID, Scenario, Pre-conditions, Steps, Expected, Actual, Duration, Status, Remarks

### Functionality Tests Sheet
- 5 rows of test cases (TC-CS-FUNC-11 to TC-CS-FUNC-15)
- Same column structure as Major Tests

### Edge Cases Sheet
- 3 rows of test cases (TC-CS-EDGE-08 to TC-CS-EDGE-10)
- Same column structure

---

## Information Required from You

To complete the full setup and execution, please provide:

1. **Environment Configuration**
   - CRM_URL (default: http://localhost:5174)
   - CLIENT_MEMBER_QUERY (default: m1@democlient.com)
   - CLIENT_PORTAL_URL (default: http://localhost:5175)
   - REDIS_HOST and REDIS_PORT for OTP verification (if testing client portal access)

2. **Test Data Requirements**
   - Minimum 3-4 case studies in the Case Study Library table
   - At least one enabled client member with email (default: m1@democlient.com)
   - Saved session in `/sessions/session-data.json`

3. **Backend Verification**
   - Confirm `/api/crm/case-studies/shares` endpoint supports expiryDays parameter
   - Confirm database stores expiryAt/expiredAt timestamp correctly
   - Confirm NULL value for "Never" expiry is handled correctly

4. **Client Portal Testing** (Optional)
   - If you want to test actual access through client portal:
     - Provide client portal credentials
     - Confirm client portal can access shared links
     - Confirm expired links return 410 status code

5. **Execution Preferences**
   - Run tests in headless mode? (default: false for visibility)
   - Run tests in parallel or serial? (default: serial for reliability)
   - Generate screenshots on failure? (default: yes)
   - Retry failed tests? (default: 1 retry)

---

## Next Steps

1. ✅ Test cases created and documented in Excel
2. ✅ Test implementations added to spec file
3. ⏳ **Execute tests** (currently running)
4. ⏳ **Verify test results** in HTML report
5. ⏳ **Update Excel with execution results**
6. 📋 **Review any failing tests** and address issues
7. 📊 **Generate statistics** using `npm run stats:case-studies-excel`

---

## Support & Troubleshooting

### Common Issues & Solutions

**Issue:** Tests timeout waiting for elements
- **Solution:** Increase timeout in playwright.config.js or specific test

**Issue:** "No matching client members" error
- **Solution:** Verify CLIENT_MEMBER_QUERY is correct and member exists in database

**Issue:** Share link URL is empty
- **Solution:** Check backend endpoint `/api/crm/case-studies/shares` is responding correctly

**Issue:** Excel file not updating with results
- **Solution:** Ensure `case-studies-excel-utils.js` is properly configured

### Debug Mode
```bash
PWDEBUG=1 npx playwright test --project=case-studies
```

---

**Document Version:** 1.0  
**Last Updated:** November 18, 2026, 13:32 IST  
**Author:** Automated Test Suite Generator  
**Status:** Test cases created, execution pending
