import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  // Raporlama: HTML (görsel) + list (terminal)
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    // Hata olduğunda adım adım zaman-yolculuğu kaydı ve ekran görüntüsü
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  // Aynı testler iki tarayıcı motorunda koşar (cross-browser)
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});
