import {defineConfig, devices} from '@playwright/test';

export default defineConfig({
    testDir: './tests',

    fullyParallel: true,

    use: {
        baseURL: 'https://automationexercise.com/',

        trace: 'on-first-retry',

        testIdAttribute: 'data-qa',

        screenshot: 'on',

        viewport: {width: 1920, height: 1080},
    },

    reporter: [
        ['list'],
        ['html'],
        ['allure-playwright', { resultsDir: 'allure-results' }],
    ],

    projects: [
        {
            name: 'chromium',
            use: {...devices['Desktop Chrome']},
        },

        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] },
        },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] },
        },

        {
            name: 'Mobile Chrome',
            use: { ...devices['Pixel 5'] },
        },
        {
            name: 'Mobile Safari',
            use: { ...devices['iPhone 12'] },
        },

        // {
        //   name: 'Microsoft Edge',
        //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
        // },
        // {
        //   name: 'Google Chrome',
        //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
        // },
    ],
});