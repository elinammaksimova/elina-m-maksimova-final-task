import { Page } from '@playwright/test';
import { test as base, expect } from './pages.fixture';
import { ShopUser } from '../utils/shopApiClient';
import { createTestUser } from '../utils/newUserDetails';

type AuthFixtures = {
    testUser: ShopUser;
    authenticatedShopPage: Page;
};

export const test = base.extend<AuthFixtures>({
    testUser: async ({ shopApi }, use) => {
        const user = createTestUser();
        await shopApi.createAccount(user);
        await use(user);
        await shopApi.deleteAccount(user.email, user.password);
    },

    authenticatedShopPage: async ({ page, testUser, loginPage, homePage }, use) => {
        await page.goto('/login');
        await loginPage.login(testUser.email, testUser.password);
        await homePage.expectLoggedIn(testUser.name);
        await use(page);
    },
});

export { expect };