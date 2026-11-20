# 🚀 Quick Reference - Running Tests

## All Tests (Original + Link Expiry)
```bash
npm run test:case-studies
```
✅ Runs: 31 tests (18 original + 13 Link Expiry)  
⏱️ Time: ~2.6 minutes

---

## Link Expiry Tests Only
```bash
npm run test:case-studies -- --grep "Link Expiry"
```
✅ Runs: 13 tests  
⏱️ Time: ~25 seconds

---

## Single Test
```bash
npm run test:case-studies -- --grep "TC-CS-MAJ-11"
```
✅ Runs: 1 test  
⏱️ Time: ~7 seconds

---

## HTML Report
```bash
npx playwright test --project=case-studies --reporter=html
```
📊 Report: `reports/playwright-html/index.html`

---

## Recent Test Results

| Test Suite | Status | Count | Time |
|-----------|--------|-------|------|
| Original Case Studies | ✅ PASS | 18 tests | 2m 12s |
| Link Expiry | ✅ PASS | 13 tests | 23.8s |
| **Total** | **✅ PASS** | **31 tests** | **2m 36s** |

---

## Latest Execution Log

**Date:** 2026-11-18T13:55:31+05:30  
**Result:** ✅ ALL PASSED  
**Failed:** 0  
**Skipped:** 0

---

## Test Coverage

### Original Tests (40 test cases across 18 test groups)
- UI Tests: 8 tests
- Functionality Tests: 10 tests
- Major Tests: 10 tests
- Minor Tests: 5 tests
- Edge Case Tests: 7 tests

### Link Expiry Tests (13 new tests)
- Expiry Options: 4 (In 7 days, In 30 days, In 90 days, Never)
- Major Tests: 5 (dropdown + 4 expiry links)
- Functionality Tests: 5 (dropdown state for each expiry)
- Edge Case Tests: 3 (dialog reopen, access mode, non-expiring link)

---

## Common Issues & Solutions

### Issue: Tests timeout
**Solution:** Ensure:
1. Local CRM server is running (`npm run dev` or `npm run build && npm run start`)
2. Browser not closed unexpectedly
3. Environment variables set in `.env`

### Issue: "Cannot find element"
**Solution:** 
1. Browser might be stale - browser context uses `beforeAll/afterAll`
2. Wait for page to load with `waitForLoadState('networkidle')`
3. Check page URL with `page.url()`

### Issue: Link Expiry tests fail but original pass
**Solution:**
1. The Link Expiry tests create a new collection for each run
2. If collection can't be created, all tests fail
3. Check that collection creation works in first test (TC-CS-MAJ-11)

---

## Debug Mode

```bash
# Run with headed browser (see actions in real-time)
# Already configured: HEADLESS=false in .env

# Slow down actions to see what's happening
# Already configured: SLOW_MO=500 in .env

# View screenshots on failure
# Automatically saved to: test-results/

# View full test output
npm run test:case-studies -- --reporter=verbose
```

---

## Test Location

📂 **Test File:** `modules/06_case_studies/case-studies.spec.js`

**Test Ranges:**
- Original tests: Lines 240-1125
- Link Expiry tests: Lines 1087-1398

**Helper Functions:**
- `runCase()`: Line 186 (logs test results to Excel)
- `pickRandomIndices()`: Line 211
- `dismissToasts()`: Line 217

---

## Excel Tracking

📊 **File:** `modules/06_case_studies/Vedak_CRM_Case_Studies_TestCases.xlsx`

**Sheets:**
- CRM Master Test Cases (all 53 tests with execution tracking)

**Auto-Updated Columns:**
- Status (PASS/FAIL)
- Duration
- Execution Date
- Remarks

---

## CI/CD Integration

To add to CI/CD pipeline:
```yaml
- name: Run Case Studies Tests
  run: npm run test:case-studies
  
- name: Upload Test Results
  if: always()
  uses: actions/upload-artifact@v3
  with:
    name: test-results
    path: test-results/
```

---

## Support

**Documentation:**
- Master Sheet Guide: `documentation/MASTER_SHEET_GUIDE.md`
- Link Expiry Documentation: `documentation/LINK_EXPIRY_TEST_DOCUMENTATION.md`
- Execution Complete: `LINK_EXPIRY_EXECUTION_COMPLETE.md`

**Questions?**
1. Check the documentation files
2. Review test code comments in `case-studies.spec.js`
3. Check test results screenshots in `test-results/`

