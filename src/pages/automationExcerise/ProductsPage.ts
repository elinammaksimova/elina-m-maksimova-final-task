import {Page, expect, Locator} from "@playwright/test";
import {BasePage} from "./BasePage";
import {Product} from "../../utils/product";
import {parsePrice} from "../../utils/product";

export class ProductsPage extends BasePage {

    readonly heading: Locator;
    readonly productCards: Locator;
    readonly productNames: Locator;
    readonly productPrices: Locator;
    readonly productHoverAddToCartButtons: Locator;
    readonly addedLabel: Locator;
    readonly continueShoppingButton: Locator;
    readonly viewCartLink: Locator;
    readonly searchBar: Locator;
    readonly searchButton: Locator;
    readonly searchedProductsHeader: Locator;

    constructor(page: Page) {
        super(page);

        this.heading = page.getByRole('heading', { name: 'All Products' });
        this.productCards = page.locator('.features_items .product-image-wrapper');
        this.productNames = this.productCards.locator('.productinfo p');
        this.productPrices = this.productCards.locator('.productinfo h2');
        this.productHoverAddToCartButtons = this.productCards.locator('.product-overlay .add-to-cart');
        this.addedLabel = page.getByRole('heading', { name: 'Added!' });
        this.continueShoppingButton = page.locator('#cartModal').getByRole('button', { name: 'Continue Shopping' });
        this.viewCartLink = page.locator('#cartModal').getByRole('link', { name: 'View Cart' });
        this.searchBar = page.getByRole('textbox', { name: 'Search Product' });
        this.searchButton = page.locator('#submit_search');
        this.searchedProductsHeader = page.getByRole('heading', { name: 'Searched Products' });
    };

    async open(): Promise<void> {
        await this.page.goto('/products');
    };

    async expectOpened():Promise<void> {
        await expect(this.page).toHaveURL('/products');
        await expect(this.heading).toBeVisible();
    };

    async addItemToCart(index: number): Promise<Product> {
        const product: Product = {
            name: (await this.productNames.nth(index).innerText()).trim(),
            price: parsePrice(await this.productPrices.nth(index).innerText()),
        };

        await this.productCards.nth(index).hover();
        await expect(this.productHoverAddToCartButtons.nth(index)).toBeVisible();
        await this.productHoverAddToCartButtons.nth(index).click();

        return product;
    };

    async viewCartFromModal():Promise<void> {
        await expect(this.addedLabel).toBeVisible();
        await this.viewCartLink.click();
    };

    async searchQuery(item: string):Promise<void> {
        await this.searchBar.fill(item);
    }

    async submitSearch(): Promise<void> {
        await this.searchButton.click();
    }

    async expectHeadingPresent(item: string):Promise<void> {
        await expect(this.page).toHaveURL(`/products?search=${encodeURIComponent(item)}`);
        await expect(this.searchedProductsHeader).toBeVisible();
    }

    async expectProductsContainSearchQuery(item: string):Promise<void> {
        for (const name of await this.productNames.all()) {
            await expect.soft(name, `Product card should contain "${item}" in their name.`).toContainText(item, { ignoreCase: true });
        }
    }

    async expectAtLeastOneProduct():Promise<void> {
        await expect(this.productNames.first()).toBeVisible();
    }

    async continueShoppingFromModal():Promise<void> {
        await expect(this.addedLabel).toBeVisible();
        await this.continueShoppingButton.click();
        await expect(this.addedLabel).toBeHidden();
    }
}