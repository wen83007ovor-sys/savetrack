const fs = require('fs');
const { defineConfig } = require('@playwright/test');

// This sandbox ships a pre-installed Chromium binary at a fixed path instead of
// the browser revision @playwright/test expects; reuse it here when present.
// In CI (no such path), Playwright falls back to its own installed browser.
const sandboxChromium = '/opt/pw-browsers/chromium';
const launchOptions = fs.existsSync(sandboxChromium) ? { executablePath: sandboxChromium } : {};

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:8765',
    launchOptions,
  },
  webServer: {
    command: 'node tests/static-server.js',
    url: 'http://localhost:8765',
    reuseExistingServer: !process.env.CI,
  },
});
