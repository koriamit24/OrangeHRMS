// import { defineConfig, devices } from '@playwright/test';

// export default defineConfig({
// testDir: './tests',           // ✔ Your tests folder
//   fullyParallel: true,
//   //forbidOnly: !!process.env.CI,
//   //retries: process.env.CI ? 2 : 0,
//   //workers: process.env.CI ? 1 : undefined,

//   reporter: [['html', { open: 'always' }]],

//use: {
//     trace: 'on',
//     screenshot: 'only-on-failure',
//     video: 'retain-on-failure',
//     headless: false,
//   },

//   projects: [
//     // ✔ This setup project must match the actual file name (global.setup.ts)
//     {
//       name: 'setup',
//       testMatch: /.*global\.setup\.ts/,
//     },

//     {
//       name: 'chromium',
//       dependencies: ['setup'],
//       use: {
//         ...devices['Desktop Chrome'],

//         // ✔ Make sure this file exists, else error
//         storageState: './playwright/.auth/state.json'
//       }
//     },
//   ],
// });


import { devices } from "@playwright/test";

projects: [
  {
    name: "API Tests",
    testMatch: /.*api.*\.ts/,
    use: {
      headless: true
    }
  },

  {
    name: "setup",
    testMatch: /.*global\.setup\.ts/,
  },

  {
    name: 'chromium',
    dependencies: ['setup'],
    use: {
      ...devices['Desktop Chrome'],
      storageState: "./playwright/.auth/state.json"
    }
  }
]