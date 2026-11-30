const { defineConfig } = require('@playwright/test');

const baseURL = 'http://127.0.0.1:4173';

module.exports = defineConfig({
  testDir: './tests',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL, browserName: 'chromium' },
  webServer: {
    command: 'npm run demo',
    url: baseURL,
    reuseExistingServer: false
  }
});
