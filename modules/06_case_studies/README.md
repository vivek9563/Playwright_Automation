# Module 06 — Case Studies & Saved Collections (Branch `VD-2310`)

Dedicated Playwright automation suite and Excel test-case workbook for the Vedak CRM **Case Study Library, Saved Collections, and Client Member Sharing** feature implemented on branch `VD-2310`.

## Dedicated Folder Contents

- `Vedak_CRM_Case_Studies_TestCases.xlsx` — Common Excel workbook with **6 tabs**:
  - `Summary` (Executive dashboard with pass rate, per-tab duration, and Total Suite Execution Duration)
  - `UI Tests` (8 test cases)
  - `Functionality Tests` (10 test cases)
  - `Major Tests` (7 test cases)
  - `Minor Tests` (5 test cases)
  - `Edge Cases` (6 test cases)
- `case-studies-excel-utils.js` — Workbook generator, non-destructive test-case syncer, live execution status & duration updater, and CLI stats reporter.
- `case-studies.spec.js` — Complete Playwright automation suite that runs all 36 test cases, records exact per-case execution duration (`ms`/`s`) and suite duration, and automatically updates `Vedak_CRM_Case_Studies_TestCases.xlsx` in `test.afterAll`.

## Codebase Analysis Summary (`VD-2310`)

- **CRM Frontend** (`crm-frontend/src/app/case-studies/`):
  - `index.tsx`: Library tab (title/brief debounced search, 4 facet filters, sorting, pagination, select-all matching, random row checkboxes), right-side `Your collection` panel (reordering up/down, remove item, Review & save sheet with title & optional introduction, DOCX/XLSX/PDF export, Share, Start new with dirty-state discard guard), and `Saved collections` tab (Open/Reuse, Share, Remove confirmation dialog, Shared links).
  - `CaseDrawer.tsx`: Slide-out drawer showing project ID (`P-...`), Year, Industry, Function, Geography, Brief, Details, and `Add to collection` / `In collection` button.
  - `Sharing.tsx`: `ShareDialog` (`Only me`, `Selected client members`, `Anyone with the link`, `Anyone with the link and passcode`; debounced `/recipients?q=...` search min 2 chars; `Link expires`: `In 7 days`, `In 30 days`, `In 90 days`, `Never`) and `SharedLinks` dialog (list, Copy, Revoke).
- **CRM Backend** (`crm-backend/routes/caseStudyRoutes.ts`, `services/case-studies/index.ts`, `library.ts`, `files.ts`):
  - Protected routes under `/api/crm/case-studies/*` requiring `verifyTeamLoginToken` + CRM actor.
  - Optimistic revision locking on collection updates, snapshot persistence, AES-256-GCM encrypted recoverable share tokens (`CASEBOOK_TOKEN_KEY`), DOCX/XLSX/PDF export generation, and client recipient validation.
  - **Codebase Parity Finding (covered in `TC-CS-EDGE-06`)**: `Sharing.tsx` includes `Anyone with the link and passcode` (`passcode`), whereas `crm-backend/services/case-studies/index.ts` currently validates `accessMode` against `['private', 'public', 'client_members']` only.

## Commands

Run from `/Users/vivek/Documents/workspace/Playwright Automation`:

```sh
# 1. Generate / sync Excel workbook (preserves existing PASS/FAIL statuses)
npm run generate:case-studies-excel

# 2. Check live workbook counts & execution durations
npm run stats:case-studies-excel

# 3. Execute the full Playwright suite (auto-updates Excel statuses & durations)
npm run test:case-studies

# Optional overrides:
# CRM_URL=http://localhost:5174 CLIENT_MEMBER_QUERY=m1@democlient KEEP_TEST_COLLECTION=true npm run test:case-studies
```
