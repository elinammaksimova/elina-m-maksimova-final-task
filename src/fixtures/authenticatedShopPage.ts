import {Page} from '@playwright/test';
import {expect, test as base} from './pages.fixture';
import {ShopUser} from '../utils/shopApiClient';
import {generateUser} from '../utils/newUserDetails';

type AuthFixtures = {
    testUser: ShopUser;
    authenticatedShopPage: Page;
};

export const test = base.extend<AuthFixtures>({
    testUser: async ({}, use) => {
        await use(generateUser());
    },

    authenticatedShopPage: async ({page, testUser, homePage, loginPage, signupPage, accountCreatedPage}, use) => {
        await homePage.open();
        await homePage.openSignupLogin();
        await loginPage.startNewUserSignup(testUser.name, testUser.email);
        await signupPage.fillInformationAndSubmit(testUser);
        await accountCreatedPage.verifyAccountCreatedAndContinue();
        await page.waitForURL('/');
        await homePage.expectLoggedIn(testUser.name);
        await use(page);
    },
});

export function deleteTestUserAfterEach(): void {
    test.afterEach(async ({shopApi, testUser}) => {
        await shopApi.deleteAccount(testUser.email, testUser.password);
    });
}

export {expect};