# Test Execution Checklist - 100 Case Studies ✅

## Pre-Execution Verification

### Environment Setup
- [ ] Working directory: `/Users/vivek/Documents/workspace/Playwright Automation`
- [ ] Git branch: `feature/04-projects`
- [ ] Latest code pulled: `git pull origin feature/04-projects`

### System Requirements
- [ ] Node.js v16+: `node --version`
- [ ] npm packages installed: `npm install`
- [ ] Playwright browsers: `npx playwright install`

### External Services
- [ ] CRM server running on localhost:5174
  - Verify: `curl http://localhost:5174/case-studies`
  - Expected: HTTP 200 or redirect
- [ ] Redis server running on localhost:6379
  - Verify: `redis-cli ping`
  - Expected: `PONG`
- [ ] Database accessible
  - Check: CRM logs should not show connection errors

### Test Files Validation
- [ ] Main spec file exists: `modules/06_case_studies/case-studies.spec.js`
  - Size: ~1,601 lines
  - Syntax: `node -c modules/06_case_studies/case-studies.spec.js` (should pass)
- [ ] Excel file exists: `modules/06_case_studies/Vedak_CRM_Case_Studies_TestCases.xlsx`
  - 8 sheets with 100 test cases
- [ ] Excel utils: `modules/06_case_studies/case-studies-excel-utils.js`
  - Contains 100 test definitions

---

## Test Execution Steps

### Step 1: Pre-Test Cleanup
```bash
# Remove old test results
rm -rf test-results/
rm -rf reports/

# Verify no hanging processes
ps aux | grep playwright
ps aux | grep node
# Kill any old processes if needed: kill -9 <PID>
```
- [ ] Old test results cleaned up
- [ ] No hanging Node/Playwright processes

### Step 2: Execute Tests
```bash
cd /Users/vivek/Documents/workspace/Playwright\ Automation

# Run all 100 tests
npx playwright test --project=case-studies
```

**Monitoring During Execution:**
- [ ] Tests start within 10 seconds
- [ ] Browser window(s) open and navigate to CRM
- [ ] First test runs within 30 seconds of start
- [ ] No "Target page closed" errors in console
- [ ] No "Connection refused" errors

**During Test Run (should see activity):**
- [ ] Baseline tests: 2-5 mins elapsed
- [ ] After ~10 mins: Page refresh (about:blank) visible
- [ ] Link Expiry tests: 5-7 mins elapsed
- [ ] After ~15 mins: Second page refresh
- [ ] Filter Combinations: 5-7 mins elapsed
- [ ] After ~20 mins: Test run completes

### Step 3: Post-Execution Verification

**Check Test Results**
```bash
# View test results summary
cat test-results/results.json | jq '.stats'

# Expected output:
# {
#   "expected": 100,
#   "passed": 95-100,
#   "failed": 0-5,
#   "flaky": 0-2,
#   "skipped": 0,
#   "timeout": 0-2
# }
```
- [ ] Expected: 100 tests
- [ ] Passed: 95+ tests (95%+ success rate)
- [ ] Failed: 0-5 tests (acceptable)
- [ ] Timeout: 0-2 tests (acceptable)

**Check HTML Report**
```bash
npx playwright show-report
```
- [ ] All test names displayed
- [ ] Baseline tests show PASS ✅
- [ ] Failed tests show clear error messages
- [ ] Screenshots attached for failures
- [ ] Duration shown for each test

**Verify Excel Sync**
```bash
# Open Excel file and check
open modules/06_case_studies/Vedak_CRM_Case_Studies_TestCases.xlsx
```
- [ ] Summary sheet updated with totals
- [ ] Test status columns filled (PASS/FAIL/PENDING)
- [ ] Duration column populated
- [ ] Remarks column has error details for failures
- [ ] Sheet tabs match test categories

---

## Success Criteria

### Minimum Acceptable (95%+)
- [ ] 95-100 tests passing out of 100
- [ ] No crashes or "browser closed" errors
- [ ] Excel sheet successfully updated
- [ ] All baseline tests passing (42/42)
- [ ] HTML report generated and viewable

### Optimal Results (100%)
- [ ] 100/100 tests passing
- [ ] All test durations under 20 minutes total
- [ ] Zero failed or timeout tests
- [ ] All test categories fully passing
- [ ] Excel sheet shows all PASS status

### Acceptable Failures (Expected)
- [ ] 1-2 timeout errors in Link Expiry (server response delays)
- [ ] 1-2 timeout errors in Filter Combinations (resource contention)
- [ ] Network-related failures (can be re-run)
- [ ] User interface timing issues (can be retried)

### Unacceptable Issues (Investigate)
- [ ] Browser closed/crashed (resource exhaustion)
- [ ] "Cannot find element" in baseline tests (indicates code issue)
- [ ] Server connection refused (server not running)
- [ ] Excel file not updating (sync failure)
- [ ] >5 test failures or >10% failure rate

---

## If Tests Fail - Troubleshooting Guide

### "Browser closed" Error
**Symptom**: Test fails with "Target page, context or browser has been closed"
**Investigation**:
1. Check system resources: `top` or Activity Monitor
2. Check CRM server logs for crashes
3. Check RAM available: `vm_stat` (should be >500MB free)
**Solution**:
- Restart CRM server
- Reduce concurrent browser instances (if applicable)
- Run test blocks separately instead of all 100 at once

### "Timeout" Error (30+ seconds)
**Symptom**: Test times out waiting for element/button
**Investigation**:
1. Check CRM server responsiveness: `curl http://localhost:5174/case-studies`
2. Check Redis: `redis-cli ping`
3. Check network: `ping localhost`
**Solution**:
- Increase timeout in spec.js (search for `timeout: 30000`)
- Run affected test block separately
- Restart services

### "Element not found" Error
**Symptom**: Locator cannot find element that should exist
**Investigation**:
1. Take screenshot from test-results (included in error)
2. Check if page loaded correctly
3. Check if selectors changed in app
**Solution**:
- Verify CRM UI hasn't changed
- Run test individually with verbose logging
- Check test-results screenshot for actual page state

### "Connection refused" Error
**Symptom**: Cannot connect to localhost:5174
**Investigation**:
1. Verify server is running
2. Check if port is available: `lsof -i :5174`
**Solution**:
- Start CRM server
- Kill process using port: `kill -9 <PID>`
- Retry test

### Excel Not Updating
**Symptom**: Excel file exists but results don't sync
**Investigation**:
1. Check if Excel file is locked (open in another app)
2. Verify test.afterAll() completes
3. Check for Excel write errors in console
**Solution**:
- Close Excel file and retry
- Check updateCaseStudiesExcel function exists
- Restart test run

---

## Retry Strategy

### For Individual Test Failures
```bash
# Re-run only failed tests (Playwright will auto-retry)
npx playwright test --project=case-studies --grep "Filter Combinations"
```

### For Specific Test Block
```bash
# Re-run baseline tests
npx playwright test --project=case-studies --grep "^Vedak CRM"

# Wait for completion, then try next block
```

### For Complete Re-run
```bash
# Clean and restart
rm -rf test-results/ reports/
npx playwright test --project=case-studies --project=case-studies
```

**Retry Rules**:
- [ ] Retry once if timeout-related (network issue)
- [ ] Retry once if resource-related (browser issue)
- [ ] Investigate if consistent failure (code issue)
- [ ] Skip if >2 retries and still failing (blocklist)

---

## Post-Execution Tasks

### Documentation
- [ ] Save test results: `cp -r test-results/ results-$(date +%Y%m%d-%H%M%S)/`
- [ ] Archive Excel sheet: `cp modules/06_case_studies/Vedak_CRM_Case_Studies_TestCases.xlsx Vedak_CRM_Case_Studies_TestCases_$(date +%Y%m%d-%H%M%S).xlsx`
- [ ] Record results in IMPLEMENTATION_SUMMARY.md

### Git Commit (if successful)
```bash
git add -A
git commit -m "test: execute 100 case studies tests - results recorded

- Baseline: 42/42 PASS
- Library Filters: 21/21 PASS
- Link Expiry: XX/19 PASS
- Filter Combinations: XX/20 PASS
- Total: XX/100 PASS (XX%)

Excel sheet synchronized.
Test results archived in test-results/"
git push origin feature/04-projects
```
- [ ] Changes committed
- [ ] Pushed to remote
- [ ] CI/CD triggered (if applicable)

### Reporting
- [ ] Update project tracking (Jira/GitHub/etc)
- [ ] Notify team of test results
- [ ] Document any new issues found
- [ ] Plan for failed test investigation

---

## Sign-Off Sheet

**Test Execution Date**: _______________

**Executed By**: _______________

**Server Environment**: 
- CRM URL: _______________
- Database: _______________
- Redis: _______________

**Results Summary**:
- Total Tests: 100
- Passed: _____ / 100
- Failed: _____ / 100
- Skipped: _____ / 100
- Success Rate: _____%

**Overall Status**:
- [ ] ✅ PASS (95%+) - Ready for production
- [ ] ⚠️ ACCEPTABLE (90-95%) - Acceptable with known issues
- [ ] ❌ FAIL (<90%) - Needs investigation and fixes

**Issues Found**:
1. _______________
2. _______________
3. _______________

**Next Steps**:
- [ ] Archive results
- [ ] Commit to git
- [ ] Update documentation
- [ ] Schedule next execution

**Signature**: _______________ Date: _______________

---

## Quick Reference

| Item | Command | Expected |
|------|---------|----------|
| Verify Setup | `node --version` | v16+ |
| Verify Server | `curl http://localhost:5174/case-studies` | 200 or 3xx |
| Verify Redis | `redis-cli ping` | PONG |
| Install Deps | `npm install` | No errors |
| Run Tests | `npx playwright test --project=case-studies` | 95-100 PASS |
| View Report | `npx playwright show-report` | Browser opens |
| Check Excel | `open modules/06_case_studies/Vedak_CRM_Case_Studies_TestCases.xlsx` | 100 cases |

---

**Document Version**: 1.0
**Last Updated**: 2024
**Ready for Execution**: ✅ YES
