import {defineConfig, devices} from '@playwright/test';
import {defineBddConfig} from 'playwright-bdd';

// Turns the Gherkin files in features/ into Playwright tests in .features-gen/ (run by `npx bddgen`).
const testDir = defineBddConfig({
    features: 'features/**/*.feature',
    steps: 'src/steps/**/*.ts',
});

export default defineConfig({
    testDir,

    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : 3,

    timeout: process.env.CI ? 60_000 : 30_000,

    expect: {
        timeout: process.env.CI ? 15_000 : 5_000,
    },

    use: {
        trace: 'on-first-retry',
        testIdAttribute: 'data-qa',
        viewport: {width: 1920, height: 1080},
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        navigationTimeout: 30_000,
    },

    reporter: [
        ['list'],
        ['html', {open: 'never'}],
        ['allure-playwright', {resultsDir: 'allure-results'}],
        // Read by Jenkins (test trend graph and per-test history).
        ['junit', {outputFile: 'junit-results/results.xml'}],
    ],

    projects: [
        {
            name: 'automation-exercise',
            use: {
                ...devices['Desktop Chrome'],
                baseURL: 'https://automationexercise.com',
                viewport: {width: 1920, height: 1080},
            },
        },
    ],
});