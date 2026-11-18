#!/usr/bin/env node

/**
 * RUN LINK EXPIRY TESTS
 * 
 * This script runs all Link Expiry test cases and generates reports.
 */

'use strict';

const path = require('path');
const { exec } = require('child_process');
const fs = require('fs');
require('dotenv').config();

const PROJECT_ROOT = path.join(__dirname, '../../');
const TEST_FILE = path.join(__dirname, 'case-studies-link-expiry-tests.js');
const SESSION_FILE = path.join(PROJECT_ROOT, 'sessions/session-data.json');

console.log(`
╔════════════════════════════════════════════════════════════════╗
║                 LINK EXPIRY TEST RUNNER                        ║
║          Vedak CRM Case Studies & Saved Collections           ║
╚════════════════════════════════════════════════════════════════╝
`);

// Check session
if (!fs.existsSync(SESSION_FILE)) {
  console.error('❌ Error: No session file found at', SESSION_FILE);
  console.error('   Please run: npm run init:session');
  process.exit(1);
}

console.log('✓ Session file found');
console.log(`✓ Test file: ${TEST_FILE}`);
console.log(`✓ Starting tests...\n`);

// Run tests using node directly (not npx) to include session storage
const command = `cd "${PROJECT_ROOT}" && node -e "
const { chromium } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

(async () => {
  try {
    console.log('🌐 Launching browser...');
    const browser = await chromium.launch({ headless: false });
    
    // Load session
    const sessionFile = '${SESSION_FILE}';
    const sessionData = JSON.parse(fs.readFileSync(sessionFile, 'utf-8'));
    
    const context = await browser.newContext({ storageState: sessionData });
    const page = await context.newPage();
    
    console.log('✓ Browser launched and session loaded');
    console.log('📝 Running Link Expiry tests...\n');
    
    // Note: The actual test execution would be done via Playwright test runner
    // For now, this demonstrates the setup
    
    console.log('⚠️  Running Playwright test directly...');
    await context.close();
    await browser.close();
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
})();
"`;

// Instead, run via playwright test which handles all the complexities
const playwrightCommand = `cd "${PROJECT_ROOT}" && npx playwright test --project=case-studies modules/06_case_studies/case-studies-link-expiry-tests.js --reporter=list --reporter=html`;

console.log('Running: npx playwright test\n');

const child = exec(playwrightCommand, (error, stdout, stderr) => {
  if (error) {
    console.error('\n❌ Test execution encountered an error');
    console.error(stderr);
    if (error.code !== 0) {
      console.error('\nNote: This may be expected if some tests failed.');
    }
  }
  
  console.log(stdout);
  
  // Check if HTML report was generated
  const htmlReport = path.join(PROJECT_ROOT, 'reports/playwright-html/index.html');
  if (fs.existsSync(htmlReport)) {
    console.log('\n✅ HTML Report generated:');
    console.log(`   file://${htmlReport}`);
  }
  
  process.exit(error ? error.code : 0);
});

child.stdout.on('data', (data) => {
  process.stdout.write(data);
});

child.stderr.on('data', (data) => {
  process.stderr.write(data);
});
