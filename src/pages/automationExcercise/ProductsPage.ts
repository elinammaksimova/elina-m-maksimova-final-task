import {expect, Locator, Page} from "@playwright/test";
import {BasePage} from "./BasePage";
import {parsePrice, Product} from "../../utils/product";

export class ProductsPage extends BasePage {

    readonly heading: Locator;
    readonly productCards: Locator;
    readonly productNameLabels: Locator;
    readonly productPriceLabels: Locator;
    readonly productHoverAddToCartButtons: Locator;
    readonly addedLabel: Locator;
    readonly continueShoppingButton: Locator;
    readonly viewCartLink: Locator;
    readonly searchBar: Locator;
    readonly searchButton: Locator;
    readonly searchedProductsHeader: Locator;
    readonly viewProductLink: Locator;
    readonly cartModal: Locator;

    constructor(page: Page) {
        super(page);

        this.heading = page.getByRole('heading', {name: 'All Products'});
        this.productCards = page.locator('.features_items .product-image-wrapper');
        this.productNameLabels = this.productCards.locator('.productinfo p');
        this.productPriceLabels = this.productCards.locator('.productinfo h2');
        this.productHoverAddToCartButtons = this.productCards.locator('.product-overlay .add-to-cart');
        this.addedLabel = page.getByRole('heading', {name: 'Added!'});
        this.continueShoppingButton = page.locator('#cartModal').getByRole('button', {name: 'Continue Shopping'});
        this.viewCartLink = page.locator('#cartModal').getByRole('link', {name: 'View Cart'});
        this.searchBar = page.getByRole('textbox', {name: 'Search Product'});
        this.searchButton = page.locator('#submit_search');
        this.searchedProductsHeader = page.getByRole('heading', {name: 'Searched Products'});
        this.viewProductLink = this.productCards.getByRole('link', {name: 'View Product'});
        this.cartModal = page.locator('#cartModal');
    };

    async open(): Promise<void> {
        const productsResponse = this.page.waitForResponse(
            response => new URL(response.url()).pathname === '/products' && response.ok()
        );
        await this.page.goto('/products');
        await productsResponse;
        await expect(this.productCards.first()).toBeVisible();
    };

    async assertOnPage(): Promise<void> {
        await expect(this.page).toHaveURL('/products');
        await expect(this.heading).toBeVisible();
    };

    async addItemToCart(index: number): Promise<Product> {
        const product: Product = {
            name: (await this.productNameLabels.nth(index).innerText()).trim(),
            price: parsePrice(await this.productPriceLabels.nth(index).innerText()),
        };

        await this.productCards.nth(index).hover();
        await expect(this.productHoverAddToCartButtons.nth(index)).toBeVisible();
        await this.productHoverAddToCartButtons.nth(index).click();
        await expect(this.cartModal).toBeVisible();

        return product;
    };

    async viewCartFromModal(): Promise<void> {
        await expect(this.addedLabel).toBeVisible();
        await this.viewCartLink.click();
    };

    async searchQuery(item: string): Promise<void> {
        await this.searchBar.fill(item);
    }

    async submitSearch(): Promise<void> {
        await this.searchButton.click();
    }

    async expectHeadingPresent(item: string): Promise<void> {
        await expect(this.page).toHaveURL(`/products?search=${encodeURIComponent(item)}`);
        await expect(this.searchedProductsHeader).toBeVisible();
    }

    async expectProductsContainSearchQuery(item: string): Promise<void> {
        await expect(this.productNameLabels.first()).toBeVisible();

        const names = await this.productNameLabels.allInnerTexts();
        for (const name of names) {
            expect.soft(name, `Product card should contain "${item}" in their name.`)
                .toMatch(new RegExp(item, 'i'));
        }

    }

    async expectAtLeastOneProduct(): Promise<void> {
        await expect(this.productNameLabels.first()).toBeVisible();
    }

    async continueShoppingFromModal(): Promise<void> {
        await expect(this.addedLabel).toBeVisible();
        await this.continueShoppingButton.click();
        await expect(this.addedLabel).toBeHidden();
    }

    async openProductDetails(index: number): Promise<void> {
        await this.viewProductLink.nth(index).click();
        await expect(this.page).toHaveURL(/\/product_details\/\d+/);
    };
}