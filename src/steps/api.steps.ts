import {expect, ScenarioContext, Then, When} from './fixtures';

function lastResponse(ctx: ScenarioContext) {
    const body = ctx.productsResponse ?? ctx.messageResponse;
    expect(body, 'No API response was stored by an earlier step').toBeDefined();
    return body!;
}

When('I request the list of all products from the API', async ({shopApi, ctx}) => {
    ctx.productsResponse = await shopApi.getProducts();
});

When('I search the API for products matching {string}', async ({shopApi, ctx}, keyword: string) => {
    ctx.productsResponse = await shopApi.searchProducts(keyword);
});

When('I search the API for products without a search term', async ({shopApi, ctx}) => {
    ctx.messageResponse = await shopApi.searchProductsWithoutParameter();
});

Then('the response code is {int}', async ({ctx}, code: number) => {
    expect(lastResponse(ctx).responseCode).toBe(code);
});

Then('the response contains at least one product', async ({ctx}) => {
    const products = ctx.productsResponse?.products;
    expect(Array.isArray(products)).toBe(true);
    expect(products!.length).toBeGreaterThan(0);
});

Then('every product has an id, name, price, brand and category', async ({ctx}) => {
    for (const product of ctx.productsResponse!.products) {
        expect.soft(product, `Product ${product.id}`).toEqual(expect.objectContaining({
            id: expect.any(Number),
            name: expect.any(String),
            price: expect.any(String),
            brand: expect.any(String),
            category: expect.anything(),
        }));
    }
});

Then('all product ids are unique', async ({ctx}) => {
    const ids = ctx.productsResponse!.products.map(p => p.id);
    expect(new Set(ids).size).toBe(ids.length);
});

Then('every product name in the response contains {string}', async ({ctx}, keyword: string) => {
    for (const product of ctx.productsResponse!.products) {
        expect.soft(product.name, `Product ${product.id} name should contain "${keyword}"`).toMatch(new RegExp(keyword, 'i'));
    }
});

Then('the response message says the {string} parameter is missing', async ({ctx}, parameter: string) => {
    const message = ctx.messageResponse?.message;
    expect(message).toEqual(expect.any(String));
    expect(message).toMatch(new RegExp(parameter, 'i'));
    expect(message).toMatch(/missing/i);
});
