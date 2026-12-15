import { defineConfig } from '@playwright/test';
import base from './playwright.config';

export default defineConfig({
  ...base,
  testDir: './tests/pages',
  use: { ...base.use, baseURL: 'http://127.0.0.1:4175' },
  webServer: {
    command: 'node tests/pages/static-server.mjs',
    url: 'http://127.0.0.1:4175/task_1_portfolio/',
    reuseExistingServer: false,
  },
});
