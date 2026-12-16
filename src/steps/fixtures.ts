import {mergeTests} from '@playwright/test';
import {createBdd, defineParameterType, test as bddTest} from 'playwright-bdd';
import {expect, test as shopTest} from '../fixtures/authenticatedShopPage';
import {Product} from '../utils/product';
import {MessageResponse, ProductsResponse, ShopUser} from '../utils/shopApiClient';
import {generateUser} from '../utils/newUserDetails';
import {allureLabels, Severity} from '../utils/allureLabels';

/**
 * Data that one step produces and a later step in the same scenario checks
 * (for example the products added to the cart, or an API response).
 * A fresh object is created for every scenario.
 */
export type ScenarioContext = {
    addedProducts: Product[];
    searchQuery?: string;
    removedProductName?: string;
    productsResponse?: ProductsResponse;
    messageResponse?: MessageResponse;
    pageErrors: Error[];
};

type BddFixtures = {
    ctx: ScenarioContext;
    sitePreparation: void;
};

// Your existing fixtures (page objects, shopApi, authenticatedShopPage) plus the ones playwright-bdd needs.
const base = mergeTests(bddTest, shopTest);

export const test = base.extend<BddFixtures>({
    ctx: async ({}, use) => {
        await use({addedProducts: [], pageErrors: []});
    },

    // Replaces the old spec's top-level beforeEach: runs automatically for every scenario.
    sitePreparation: [async ({page, ctx}, use) => {
        await page.addLocatorHandler(
            page.getByRole('button', {name: 'Consent'}),
            async (btn) => {
                await btn.click();
            }
        );
        await page.route(/googlesyndication|doubleclick|adservice|fundingchoicesmessages/, r => r.abort());
        page.on('pageerror', error => ctx.pageErrors.push(error));
        await use();
    }, {auto: true}],

    // One generated user per scenario. It is deleted afterwards if it was registered,
    // so a scenario that fails before signup does not fail again during cleanup.
    testUser: async ({shopApi}, use) => {
        const user: ShopUser = generateUser();
        await use(user);
        if (await shopApi.userExists(user.email)) {
            await shopApi.deleteAccount(user.email, user.password);
        }
    },
});

export {expect};

export const {Given, When, Then, Before} = createBdd(test);

/**
 * "first", "second", "third", ... in a step becomes a zero-based index (0, 1, 2, ...).
 */
const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth'];
defineParameterType({
    name: 'ordinal',
    regexp: new RegExp(ORDINALS.join('|')),
    transformer: (word: string) => ORDINALS.indexOf(word),
});

/**
 * Allure labels come from tags in the .feature files:
 *   @epic:Shopping @feature:Product_Search @story:Keyword_search @severity:normal
 * Underscores become spaces. Tags on the Feature line apply to every scenario in it.
 */
Before(async ({$tags}) => {
    const read = (name: string): string | undefined => {
        const tag = [...$tags].reverse().find(t => t.startsWith(`@${name}:`));
        return tag?.slice(name.length + 2).replace(/_/g, ' ');
    };

    const epic = read('epic');
    const feature = read('feature');
    const story = read('story');
    const severity = read('severity') as Severity | undefined;

    if (epic && feature && story && severity) {
        await allureLabels({epic, feature, story, severity});
    }
});
