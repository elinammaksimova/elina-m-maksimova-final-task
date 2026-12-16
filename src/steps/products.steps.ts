import {Then, When} from './fixtures';

When('I add the {ordinal} product to the cart', async ({productsPage, ctx}, index: number) => {
    ctx.addedProducts.push(await productsPage.addItemToCart(index));
});

When('I choose Continue Shopping in the modal', async ({productsPage}) => {
    await productsPage.continueShoppingFromModal();
});

When('I choose View Cart in the modal', async ({productsPage}) => {
    await productsPage.viewCartFromModal();
});

When('I search for {string}', async ({productsPage, ctx}, query: string) => {
    ctx.searchQuery = query;
    await productsPage.searchQuery(query);
    await productsPage.submitSearch();
});

Then('the Searched Products heading is shown', async ({productsPage, ctx}) => {
    await productsPage.expectHeadingPresent(ctx.searchQuery!);
});

Then('every product shown has {string} in its name', async ({productsPage}, query: string) => {
    await productsPage.expectProductsContainSearchQuery(query);
});

Then('at least one product is shown', async ({productsPage}) => {
    await productsPage.expectAtLeastOneProduct();
});

When('I open the details of the {ordinal} product', async ({productsPage, productDetailsPage}, index: number) => {
    await productsPage.openProductDetails(index);
    await productDetailsPage.assertOnPage();
});

Then('the product name is shown', async ({productDetailsPage}) => {
    await productDetailsPage.expectProductNameVisible();
});

Then('the category, price, availability, condition and brand are all filled in', async ({productDetailsPage}) => {
    await productDetailsPage.expectProductDetailsPresent();
});

Then('the Add to cart button is shown', async ({productDetailsPage}) => {
    await productDetailsPage.expectAddToCartButtonPresent();
});
