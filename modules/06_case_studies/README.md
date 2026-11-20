# Module 06 — Case Studies & Saved Collections

This module is maintained with:

- one common Excel workbook,
- one common Playwright spec file,
- one common JS utility file.

## Canonical files

- `Vedak_CRM_Case_Studies_TestCases.xlsx`  
  Single master workbook containing all Case Studies + Link Expiry test cases and execution tracking.

- `case-studies.spec.js`  
  Single spec file containing all automated cases (core + Link Expiry).

- `case-studies-excel-utils.js`  
  Single JS utility file for workbook sync/stats/result updates.

## Commands

Run from `/Users/vivek/Documents/workspace/Playwright Automation`:

```sh
# Sync workbook definitions (preserves existing execution data)
npm run generate:case-studies-excel

# Show workbook stats
npm run stats:case-studies-excel

# Run complete Case Studies suite
npm run test:case-studies
```
