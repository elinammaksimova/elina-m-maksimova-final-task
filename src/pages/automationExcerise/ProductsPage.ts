import {Page, expect, Locator} from "@playwright/test";
import {BasePage} from "./BasePage";

export class ProductsPage extends BasePage {

    readonly heading: Locator;
    readonly firstItemImage: Locator;
    readonly firstItemHoverAddToCartButton: Locator;
    readonly firstItemOverlay: Locator;
    readonly addedLabel: Locator;
    readonly viewCartLink: Locator;

    constructor(page: Page) {
        super(page);

        this.heading = page.getByRole('heading', { name: 'ALL PRODUCTS' });
        this.firstItemImage = page.locator('.product-image-wrapper').first();
        this.firstItemOverlay = this.firstItemImage.locator('.product-overlay');
        this.firstItemHoverAddToCartButton = this.firstItemOverlay.locator('.add-to-cart');
        this.addedLabel = page.getByRole('heading', { name: 'Added!' });
        this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
    };

    async expectOpened():Promise<void> {
        await expect(this.page).toHaveURL('/products');
        await expect(this.heading).toBeVisible();
    };

    async addFirstItemToCart():Promise<void> {
        await this.expectOpened();

        await this.firstItemImage.hover();
        await expect(this.firstItemHoverAddToCartButton).toBeVisible();
        await this.firstItemHoverAddToCartButton.click();
    };

    async viewCartFromModal():Promise<void> {
        await expect(this.addedLabel).toBeVisible();
        await this.viewCartLink.click();
    };
}