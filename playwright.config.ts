import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  /* Maximum time one test can run for. */
  timeout: 100 * 1000,

  expect: {
    timeout: 10000,
  },

  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  
  use: {
    launchOptions: {
      slowMo: 1000,
      args: ['--start-maximized'],
    },

    // Activar video
    video:{
      mode: 'on',
     size: {width: 1280, height: 720},
    },

    //Activar captura de pantalla
    screenshot: 'on',

    //Generar paso a paso del test
    trace: 'on',
  },
  
  projects: [
    {
      name: 'chromium',
      use: { //...devices['Desktop Chrome'], 
      viewport: null  },
    },
  ],
});