import {deleteTestUserAfterEach, expect, test} from '../src/fixtures/authenticatedShopPage';
import {generateUser} from '../src/utils/newUserDetails';
import {allureLabels, Severity} from '../src/utils/allureLabels';
import {ShopUser} from "../src/utils/shopApiClient";

test.beforeEach(async ({page}) => {
    await page.addLocatorHandler(
        page.getByRole('button', {name: 'Consent'}),
        async (btn) => {
            await btn.click();
        }
    );

    await page.route(/googlesyndication|doubleclick|adservice|fundingchoicesmessages/, r => r.abort());
});

test.describe('A new user can register, add a product to the cart, and complete a full checkout — verifying the order confirmation at the end.', () => {
    let user: ShopUser;

    test.beforeEach(async ({shopApi}) => {
        await test.step('Preconditions: No existing account for the generated email', async () => {
            user = generateUser();
            expect(await shopApi.userExists(user.email), `Precondition failed: account ${user.email} already exists`).toBe(false);
        });
    });

    test.afterEach(async ({shopApi}) => {
        await shopApi.deleteAccount(user.email, user.password);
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
        test.fail(true, 'Known defect: the order confirmation page does not display an order ID (it only appears in the URL /payment_done/.).');
        await allureLabels({
            epic: 'Shopping',
            feature: 'Checkout',
            story: 'Full E2E flow',
            severity: Severity.CRITICAL,
        });

        await test.step('Navigate to home page.', async () => {
            await homePage.open();
            await homePage.assertOnPage();
        });

        await test.step('Click "Signup / Login" in the navigation', async () => {
            await homePage.openSignupLogin();
        });

        await test.step('In the New User Signup form, enter a unique name and email, then click Signup', async () => {
            await loginPage.startNewUserSignup(user.name, user.email);
        });

        await test.step('Fill in the account creation form (title, name, email, password, date of birth, address fields, country, mobile number) and click Create Account', async () => {
            await signupPage.fillInformationAndSubmit(user);
        });

        await test.step('Verify the "Account Created!" confirmation page is shown, then click Continue', async () => {
            await accountCreatedPage.verifyAccountCreatedAndContinue();
        });

        await test.step(`Confirm the navbar shows 'Logged in as ${user.name}'`, async () => {
            await homePage.expectLoggedIn(user.name);
        });

        await test.step('Navigate to the Products page', async () => {
            await homePage.openProducts();
        });

        await test.step('Hover over the first product card and click Add to cart', async () => {
            await productsPage.addItemToCart(0);
        });

        await test.step('In the modal, click View Cart', async () => {
            await productsPage.viewCartFromModal();
        });

        await test.step('On the cart page, click Proceed To Checkout', async () => {
            await cartPage.verifyCartAndProceed();
        });

        await test.step('On the checkout page, verify the delivery address matches the address entered during registration, then click Place Order', async () => {
            await checkoutPage.verifyAddressAndPlaceOrder(user);
        });

        await test.step('Fill in card details (name, number, CVC, expiry) and click Pay and Confirm Order', async () => {
            await paymentPage.fillPaymentInformationAndConfirmOrder();
        });

        await test.step('"Order Placed!" confirmation message is displayed', async () => {
            await paymentPage.expectOrderPlaced();
        });

        await test.step('URL contains /payment_done/', async () => {
            await paymentPage.expectCorrectURL();
        });

        await test.step('The order ID is visible on the confirmation page', async () => {
            await paymentPage.expectOrderIDLabel();
        });

    });
});

test.describe('Searching for a product keyword filters the product list to matching items only', () => {
    test('TC-SHOP-002 — Search: keyword search returns only matching products', async ({
                                                                                           productsPage
                                                                                       }) => {
        test.fail(true, 'Known defect: searching "dress" also returns "Sleeves Top and Short - Blue & Pink", whose name does not contain "dress".');

        await allureLabels({
            epic: 'Shopping',
            feature: 'Product Saerch',
            story: 'Keyword search',
            severity: Severity.NORMAL,
        });

        const searchQuery = 'dress';
        await test.step('Navigate to the Products page', async () => {
            await productsPage.open();
            await productsPage.assertOnPage();
        });

        await test.step(`Enter "${searchQuery}" in the search input field`, async () => {
            await productsPage.searchQuery(searchQuery);
        });

        await test.step('Click the Submit (search) button', async () => {
            await productsPage.submitSearch();
        });

        await test.step('The heading "Searched Products" is displayed', async () => {
            await productsPage.expectHeadingPresent(searchQuery);
        });

        await test.step(`All visible product cards contain the word "${searchQuery}" (case-insensitive) in their name`, async () => {
            await productsPage.expectProductsContainSearchQuery(searchQuery);
        });

        await test.step('At least one product result is shown', async () => {
            await productsPage.expectAtLeastOneProduct();
        });
    });
});

test.describe('Adding two different products to the cart results in both items appearing in the cart with correct individual quantities.', () => {
    test('TC-SHOP-003 — Cart: adding multiple products updates the item count', async ({
                                                                                           productsPage,
                                                                                           cartPage
                                                                                       }) => {
        await allureLabels({
            epic: 'Shopping',
            feature: 'Cart',
            story: 'Add multiple products',
            severity: Severity.NORMAL,
        });

        await test.step('Navigate to the Products page', async () => {
            await productsPage.open();
            await productsPage.assertOnPage();
        });

        const firstProduct = await test.step('Hover over the first product and click Add to cart; in the modal click Continue Shopping', async () => {
            const product = await productsPage.addItemToCart(0);
            await productsPage.continueShoppingFromModal();
            return product;
        });

        const secondProduct = await test.step('Hover over the second product and click Add to cart; in the modal click', async () => {
            return await productsPage.addItemToCart(1);
        });

        await test.step('View Cart', async () => {
            await productsPage.viewCartFromModal();
            await cartPage.assertOnPage();
        });

        const addedProducts = [firstProduct, secondProduct];

        await test.step('The cart page shows exactly 2 rows in the product table', async () => {
            await cartPage.expectRowsInProductTable(addedProducts.length);
        });

        await test.step('Each row displays the correct product name, unit price, quantity (1), and line total', async () => {
            await cartPage.expectCorrectProductInformation(addedProducts);
        });

        await test.step('The overall cart total equals the sum of both product prices', async () => {
            await cartPage.expectCorrectCartSum(addedProducts);
        });
    });
});

test.describe('Deleting an item from the cart removes it from the product table; if the cart becomes empty the empty-cart message is shown.', () => {
    test.beforeEach(async ({productsPage}) => {
        await test.step('Preconditions: At least one product is already in the cart', async () => {
            await productsPage.open();
            await productsPage.assertOnPage();
            await productsPage.addItemToCart(0);
            await productsPage.continueShoppingFromModal();
        });
    });

    test('TC-SHOP-004 — Cart: removing a product updates the cart', async ({
                                                                               page,
                                                                               productsPage,
                                                                               cartPage
                                                                           }) => {
        await allureLabels({
            epic: 'Shopping',
            feature: 'Cart',
            story: 'Remove product',
            severity: Severity.NORMAL,
        });

        const pageErrors: Error[] = [];
        page.on('pageerror', error => pageErrors.push(error));

        await test.step('Navigate to /view_cart', async () => {
            await cartPage.open();
            await cartPage.assertOnPage();
        });

        const removedProduct = await test.step('Click the x (delete) icon in the row of the product to remove', async () => {
            return await cartPage.removeAnItem(0);
        });

        await test.step('The deleted product row is no longer present in the cart table', async () => {
            await cartPage.expectProductRemoved(removedProduct);
        });

        await test.step('If the cart is now empty, the text "Cart is empty!" (or equivalent) is visible', async () => {
            await cartPage.expectCartEmpty();
        });

        await test.step('Page does not navigate away or throw an error', async () => {
            await expect(page).toHaveURL(/\/view_cart$/);
            expect(pageErrors, 'No JavaScript errors on the page').toHaveLength(0);
        });
    });
});

test.describe('Opening a product\'s detail page displays the name, category, price, availability, condition, and brand fields with non-empty values.', () => {
    test('TC-SHOP-005 — Product detail: product information page shows correct data', async ({
                                                                                                 productsPage,
                                                                                                 productDetailsPage
                                                                                             }) => {
        await allureLabels({
            epic: 'Shopping',
            feature: 'Product Detail',
            story: 'View product info',
            severity: Severity.MINOR,
        });

        await test.step('Navigate to the Products page', async () => {
            await productsPage.open();
            await productsPage.assertOnPage();
        });

        await test.step('Click "View Product" for any product in the list', async () => {
            await productsPage.openProductDetails(0);
            await productDetailsPage.assertOnPage();
        });

        await test.step('Product name heading is visible and non-empty', async () => {
            await productDetailsPage.expectProductNameVisible();
        });

        await test.step('Category, price, availability, condition, and brand fields are all present and non-empty', async () => {
            await productDetailsPage.expectProductDetailsPresent();
        });

        await test.step('The Add to cart button is present', async () => {
            await productDetailsPage.expectAddToCartButtonPresent();
        });
    });
});

test.describe('The products API endpoint responds with a 200 response code and a non-empty array of product objects that each have the required fields.', () => {
    test('TC-SHOP-006 — API: GET /api/productsList returns a valid product list', async ({shopApi}) => {
        await allureLabels({
            epic: 'API',
            feature: 'Product API',
            story: 'List all products',
            severity: Severity.CRITICAL,
        });

        const body = await test.step('Send GET /api/productsList and parse the JSON response', async () => {
            return await shopApi.getProducts();
        });

        await test.step('ResponseCode equals 200', async () => {
            expect(body.responseCode).toBe(200);
        });

        await test.step('Products is an array with at least one element', async () => {
            expect(Array.isArray(body.products)).toBe(true);
            expect(body.products.length).toBeGreaterThan(0);
        });

        await test.step('Each product object has: id, name, price, brand, category', async () => {
            for (const product of body.products) {
                expect.soft(product, `Product ${product.id}`).toEqual(expect.objectContaining({
                    id: expect.any(Number),
                    name: expect.any(String),
                    price: expect.any(String),
                    brand: expect.any(String),
                    category: expect.anything(),
                }));
            }
        });

        await test.step('All id values are unique within the list', async () => {
            const ids = body.products.map(p => p.id);
            expect(new Set(ids).size).toBe(ids.length);
        });
    });
});

test.describe('Searching via the API with a valid keyword returns products whose names contain that keyword.', () => {
    test('TC-SHOP-007 — API: POST /api/searchProduct returns matching results', async ({shopApi}) => {
        test.fail(true, 'Known defect: API search for "top" returns "Little Girls Mr. Panda Shirt" and "Colour Blocked Shirt – Sky Blue", whose names do not contain "top".');

        test.slow();

        await allureLabels({
            epic: 'API',
            feature: 'Products API',
            story: 'Search products',
            severity: Severity.NORMAL,
        });

        const keyword = 'top';

        const body = await test.step(`Send POST /api/searchProduct with body search_product=${keyword} and parse the JSON response`, async () => {
            return await shopApi.searchProducts(keyword);
        });

        await test.step('ResponseCode equals 200', async () => {
            expect(body.responseCode).toBe(200);
        });

        await test.step('Products array is non-empty', async () => {
            expect(Array.isArray(body.products)).toBe(true);
            expect(body.products.length).toBeGreaterThan(0);
        });

        await test.step(`Every product name in the response contains "${keyword}" (case-insensitive)`, async () => {
            for (const product of body.products) {
                expect.soft(product.name, `Product ${product.id} name should contain "${keyword}"`).toMatch(new RegExp(keyword, 'i'));
            }
        });
    });
});

test.describe('Calling the search endpoint without the required search_product parameter returns a 400 error response.', () => {
    test('TC-SHOP-008 — API: POST /api/searchProduct with missing parameter returns 400', async ({shopApi}) => {
        await allureLabels({
            epic: 'API',
            feature: 'Products API',
            story: 'Missing parameter',
            severity: Severity.MINOR,
        });

        const body = await test.step('Send POST /api/searchProduct with an empty body (no search_product field) and parse the JSON response', async () => {
            return await shopApi.searchProductsWithoutParameter();
        });

        await test.step('ResponseCode equals 400', async () => {
            expect(body.responseCode).toBe(400);
        });

        await test.step('Message field is present and describes the missing parameter', async () => {
            expect(body.message).toEqual(expect.any(String));
            expect(body.message).toMatch(/search_product/i);
            expect(body.message).toMatch(/missing/i);
        });
    });
});

test.describe('A visitor can subscribe to the newsletter from the footer without being logged in and sees a confirmation', () => {
    test('TC-SHOP-009 — Subscription: subscribing from the footer shows a success message', async ({homePage}) => {
        await allureLabels({
            epic: 'Marketing',
            feature: 'Newsletter',
            story: 'Footer subscription',
            severity: Severity.MINOR,
        });

        const {email} = generateUser();

        await test.step('Navigate to / (home page)', async () => {
            await homePage.open();
            await homePage.assertOnPage();
        });

        await test.step('Scroll to the Subscription section in the footer', async () => {
            await homePage.footer.scrollToSubscription();
        });

        await test.step('Enter a valid email address in the subscription input', async () => {
            await homePage.footer.enterValidEmailAddress(email);
        });

        await test.step('Click the subscribe arrow button', async () => {
            await homePage.footer.submitEmail();
        });

        await test.step('The success message "You have been successfully subscribed!" is visible', async () => {
            await homePage.footer.expectSubscriptionSuccessMessage();
        });

        await test.step('The subscription input is cleared or a visible confirmation replaces it', async () => {
            await homePage.footer.expectSubscriptionEmailFieldEmpty();
        });
    });
});


test.describe('A logged-in user who navigates directly to /login is redirected to the home page, preventing double-login.', () => {
    deleteTestUserAfterEach();
    test('TC-SHOP-010 — Session: authenticated user is redirected away from the login page', async ({
                                                                                                        authenticatedShopPage,
                                                                                                        homePage,
                                                                                                        testUser
                                                                                                    }) => {
        await allureLabels({
            epic: 'Auth',
            feature: 'Session',
            story: 'Redirect logged-in user',
            severity: Severity.MINOR,
        });

        await test.step('With an authenticated page, navigate directly to /login', async () => {
            await authenticatedShopPage.goto('/login');
        });

        await test.step('Wait for navigation to settle', async () => {
            await authenticatedShopPage.waitForURL('/');
        });

        await test.step('The final URL is / (home page), not /login', async () => {
            await expect(authenticatedShopPage).toHaveURL('/');
        });

        await test.step(`The navbar shows 'Logged in as ${testUser.name}'`, async () => {
            await homePage.expectLoggedIn(testUser.name);
        });
    });
});
