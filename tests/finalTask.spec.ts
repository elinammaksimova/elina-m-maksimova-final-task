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

test.describe('A new user can register, add a product to the cart, and complete a full checkout — verifying the order confirmation at the end.', () => {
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
        await productsPage.addItemToCart(0);
        await productsPage.viewCartFromModal();
        await cartPage.verifyCartAndProceed();
        await checkoutPage.verifyAddressAndPlaceOrder();
        await paymentPage.fillPaymentInformationAndConfirmOrder();

        await paymentPage.verifyOrderPlaced();
    });
});

test.describe('Searching for a product keyword filters the product list to matching items only', () => {
    test('TC-SHOP-002 — Search: keyword search returns only matching products', async ({
                                                                                           productsPage
                                                                                       }) => {
        const searchQuery = 'dress';

        await productsPage.open();
        await productsPage.expectOpened();
        await productsPage.searchQuery(searchQuery);

        await productsPage.expectSearchToShowCorrectItems(searchQuery);
    });
});

test.describe('Adding two different products to the cart results in both items appearing in the cart with correct individual quantities.', () => {
    test('TC-SHOP-003 — Cart: adding multiple products updates the item count', async ({
                                                                                           productsPage, cartPage
                                                                                       }) => {
        await productsPage.open();
        await productsPage.expectOpened();

        const firstProduct = await productsPage.addItemToCart(0);
        await productsPage.continueShoppingFromModal();
        const secondProduct = await productsPage.addItemToCart(1);
        await productsPage.viewCartFromModal();

        const addedProducts = [firstProduct, secondProduct];

        await cartPage.expectOpened();
        await cartPage.expectRowsInProductTable(addedProducts.length);
        await cartPage.expectCorrectProductInformation(addedProducts);
        await cartPage.expectCorrectCartSum(addedProducts);
    });
});
