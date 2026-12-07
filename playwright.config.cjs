// UI checks: npm run test:ui  (uses your installed Chrome; starts the dev server on :3100)
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'tests',
  testMatch: /.*\.spec\.cjs/,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:3100', channel: 'chrome', screenshot: 'only-on-failure', reducedMotion: 'reduce' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'laptop', use: { viewport: { width: 1024, height: 768 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } }
  ],
  webServer: {
    command: 'node server/server.js',
    url: 'http://localhost:3100/api/health',
    env: { PORT: '3100', SESSION_SECRET: 'playwright-local-secret-0123456789abcdef' },
    reuseExistingServer: false
  }
});
