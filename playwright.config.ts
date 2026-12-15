import {defineConfig, devices} from '@playwright/test';

export default defineConfig({
    testDir: './tests',

    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : 3,

    use: {
        trace: 'on-first-retry',
        testIdAttribute: 'data-qa',
        viewport: {width: 1920, height: 1080},
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },

    reporter: [
        ['list'],
        ['html', {open: 'never'}],
        ['allure-playwright', {resultsDir: 'allure-results'}],
    ],

    projects: [
        {
            name: 'automation-exercise',
            use: {
                ...devices['Desktop Chrome'],
                baseURL: 'https://automationexercise.com',
                viewport: {width: 1920, height: 1080},
            },
            testMatch: '**/finalTask.spec.ts',
        },
    ],
});