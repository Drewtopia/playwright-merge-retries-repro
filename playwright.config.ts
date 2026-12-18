import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  workers: 1,
  retries: [{ count: 0 }, { count: 2, condition: /Target crashed/ }],
  reporter: [['./retries-reporter.ts'], ['blob']],
});
