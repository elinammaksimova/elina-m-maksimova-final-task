// import { epic, feature, story, severity, Severity } from "allure-js-commons";
import {test} from '../src/fixtures/authenticatedShopPage';
import {uniqueName, uniqueEmail} from '../src/utils/uniqueUserNameAndEmail';

test.beforeEach(async ({ page }) => {
    await page.addLocatorHandler(
        page.getByRole('button', { name: 'Consent' }),
        async (btn) => { await btn.click(); }
    );

    await page.route(/googlesyndication|doubleclick|adservice|fundingchoicesmessages/, r => r.abort());
});

test('TC-SHOP-001 — Happy path: Full shopping flow (register -> browse -> checkout)', async ({
     homePage,
     loginPage,
     signupPage,
     accountCreatedPage,
     productsPage,
     cartPage,
     checkoutPage,
     paymentPage
    }) => {
    const name = uniqueName();
    const email = uniqueEmail();

    await homePage.expectOpened();
    await homePage.openSignupLogin();
    await loginPage.startNewUserSignup(name, email);
    await signupPage.fillInformationAndSubmit();
    await accountCreatedPage.verifyAccountCreatedAndContinue();
    await homePage.expectLoggedIn(name);
    await homePage.openProducts();
    await productsPage.addFirstItemToCart();
    await productsPage.viewCartFromModal();
    await cartPage.verifyCartAndProceed();
    await checkoutPage.verifyAddressAndPlaceOrder();
    await paymentPage.fillPaymentInformationAndConfirmOrder();

    await paymentPage.verifyOrderPlaced();
});