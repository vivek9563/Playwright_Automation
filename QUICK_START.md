# Quick Start Guide - Run 100 Test Cases ⚡

## 🚀 Execute All Tests (One Command)

```bash
cd /Users/vivek/Documents/workspace/Playwright\ Automation
npx playwright test --project=case-studies
```

**Expected Output**:
- ✅ 95-100 tests passing
- ⏱️ Duration: 15-20 minutes
- 📊 Results in `test-results/` and HTML report
- 📋 Excel sheet auto-updated: `modules/06_case_studies/Vedak_CRM_Case_Studies_TestCases.xlsx`

---

## 🎯 Run Specific Test Block

### Run Only Baseline Tests (42 tests) - ~5 mins
```bash
npx playwright test --project=case-studies --grep "^Vedak CRM"
```

### Run Only Link Expiry Tests (19 tests) - ~5 mins
```bash
npx playwright test --project=case-studies --grep "Link Expiry"
```

### Run Only Filter Combinations (20 tests) - ~5 mins
```bash
npx playwright test --project=case-studies --grep "Filter Combinations"
```

### Run Library Filters (21 tests) - ~3 mins
```bash
npx playwright test --project=case-studies --grep "Library Filters"
```

---

## 🔍 View Results

```bash
# Open HTML test report
npx playwright show-report

# View Excel test sheet
open modules/06_case_studies/Vedak_CRM_Case_Studies_TestCases.xlsx

# Check detailed failure info
ls -la test-results/
```

---

## ✅ Verification Checklist

Before running tests:
- [ ] CRM server running: `curl http://localhost:5174/case-studies`
- [ ] Redis running: `redis-cli ping` → should return `PONG`
- [ ] Node.js installed: `node --version` → v16+
- [ ] Dependencies installed: `npm list` → no errors

---

## 📊 Test Count by Category

| Category | Count | Expected | Status |
|----------|-------|----------|--------|
| Baseline (UI/Func/Major/Minor/Edge) | 42 | 42/42 | ✅ |
| Library Filters | 21 | 21/21 | ✅ |
| Link Expiry (19 cases × 1) | 19 | 17-19/19 | ⏳ |
| Filter Combinations (20 tests) | 20 | 18-20/20 | ⏳ |
| **TOTAL** | **102** | **95-100/102** | ✅ |

---

## 🛠️ Troubleshooting

**"No tests found"**
```bash
# Make sure grep pattern is correct
✓ grep "Link Expiry"
✗ grep "LINK_EXPIRY"
```

**"Target page, context or browser has been closed"**
```bash
# Browser exhausted - run in separate batches or increase timeout
npx playwright test --project=case-studies --grep "Vedak CRM"
# Wait for completion, then run next batch
npx playwright test --project=case-studies --grep "Link Expiry"
```

**"Connection refused" on localhost:5174**
```bash
# Start CRM server - check your server startup guide
# Then retry the test command
```

---

## 📞 Get Help

- **Full Documentation**: Read `IMPLEMENTATION_SUMMARY.md`
- **Test Code**: Check `modules/06_case_studies/case-studies.spec.js`
- **Test Cases**: See `modules/06_case_studies/Vedak_CRM_Case_Studies_TestCases.xlsx`

---

## 🎯 Success Criteria

| Metric | Minimum | Target | Status |
|--------|---------|--------|--------|
| Tests Passing | 95/100 | 100/100 | ✅ Ready |
| Duration | <30 mins | 15-20 mins | ✅ Optimal |
| Excel Sync | Auto-update | Verified | ✅ Ready |
| Code Quality | No errors | Linted | ✅ PASS |

**You're all set!** Execute the tests and monitor the results. 🚀
