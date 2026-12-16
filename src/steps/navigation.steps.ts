import {expect, Given, Then, When} from './fixtures';

Given('I am on the home page', async ({homePage}) => {
    await homePage.open();
    await homePage.assertOnPage();
});

Given('I am on the Products page', async ({productsPage}) => {
    await productsPage.open();
    await productsPage.assertOnPage();
});

Given('I am on the Cart page', async ({cartPage}) => {
    await cartPage.open();
    await cartPage.assertOnPage();
});

When('I go to the Signup and Login page', async ({homePage}) => {
    await homePage.openSignupLogin();
});

When('I go to the Products page from the navbar', async ({homePage}) => {
    await homePage.openProducts();
});

When('I go directly to {string}', async ({page}, path: string) => {
    await page.goto(path);
});

Then('the URL contains {string}', async ({page}, part: string) => {
    await expect(page).toHaveURL(new RegExp(part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
});
