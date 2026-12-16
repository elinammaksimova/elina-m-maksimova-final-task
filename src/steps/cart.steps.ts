import {expect, Given, Then, When} from './fixtures';

Given('the cart contains a product', async ({productsPage, ctx}) => {
    await productsPage.open();
    await productsPage.assertOnPage();
    ctx.addedProducts.push(await productsPage.addItemToCart(0));
    await productsPage.continueShoppingFromModal();
});

When('I proceed to checkout from the cart', async ({cartPage}) => {
    await cartPage.verifyCartAndProceed();
});

When('I delete the {ordinal} product in the cart', async ({cartPage, ctx}, index: number) => {
    ctx.removedProductName = await cartPage.removeAnItem(index);
});

Then('the cart has {int} rows', async ({cartPage}, count: number) => {
    await cartPage.assertOnPage();
    await cartPage.expectRowsInProductTable(count);
});

Then('each row shows the right name, price, quantity 1 and line total', async ({cartPage, ctx}) => {
    await cartPage.expectCorrectProductInformation(ctx.addedProducts);
});

Then('the cart total is the sum of the product prices', async ({cartPage, ctx}) => {
    await cartPage.expectCorrectCartSum(ctx.addedProducts);
});

Then('the deleted product is no longer in the cart', async ({cartPage, ctx}) => {
    await cartPage.expectProductRemoved(ctx.removedProductName!);
});

Then('the Cart is empty message is shown if no products are left', async ({cartPage}) => {
    await cartPage.expectCartEmpty();
});

Then('I am still on the Cart page with no page errors', async ({page, ctx}) => {
    await expect(page).toHaveURL(/\/view_cart$/);
    expect(ctx.pageErrors, 'No JavaScript errors on the page').toHaveLength(0);
});
