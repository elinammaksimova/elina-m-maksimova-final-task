import {expect, Given, Then, When} from './fixtures';

Given('a new user who does not have an account yet', async ({shopApi, testUser}) => {
    expect(await shopApi.userExists(testUser.email), `Precondition failed: account ${testUser.email} already exists`).toBe(false);
});

Given('I am logged in as a newly registered user', async ({authenticatedShopPage}) => {
    // The authenticatedShopPage fixture registers testUser through the UI and logs in.
    await expect(authenticatedShopPage).toHaveURL('/');
});

When("I start signing up with the new user's name and email", async ({loginPage, testUser}) => {
    await loginPage.startNewUserSignup(testUser.name, testUser.email);
});

When('I fill in the account details and create the account', async ({signupPage, testUser}) => {
    await signupPage.fillInformationAndSubmit(testUser);
});

Then('I see that the account was created and continue', async ({accountCreatedPage}) => {
    await accountCreatedPage.verifyAccountCreatedAndContinue();
});

Then('the navbar shows that I am logged in', async ({homePage, testUser}) => {
    await homePage.expectLoggedIn(testUser.name);
});

Then('I am redirected to the home page', async ({page}) => {
    await page.waitForURL('/');
    await expect(page).toHaveURL('/');
});
