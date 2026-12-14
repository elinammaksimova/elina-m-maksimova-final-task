import {Page, expect, Locator} from "@playwright/test";
import {BasePage} from "./BasePage";

export class ProductDetailsPage extends BasePage {

    readonly productInformation: Locator;
    readonly productName: Locator;
    readonly category: Locator;
    readonly price: Locator;
    readonly availability: Locator;
    readonly condition: Locator;
    readonly brand: Locator;
    readonly addToCartButton: Locator;

    constructor(page: Page) {
        super(page);

        this.productInformation = page.locator('.product-information');
        this.productName = this.productInformation.getByRole('heading', { level: 2 });
        this.category = this.productInformation.getByText('Category:');
        this.price = this.productInformation.getByText(/Rs\.\s*\d+/);
        this.availability = this.productInformation.locator('p', { hasText: 'Availability:' });
        this.condition = this.productInformation.locator('p', { hasText: 'Condition:' });
        this.brand = this.productInformation.locator('p', { hasText: 'Brand:' });
        this.addToCartButton = this.productInformation.getByRole('button', { name: 'Add to cart' });
    };

    async expectOpened(): Promise<void> {
        await expect(this.page).toHaveURL(/\/product_details\/\d+/);
        await expect(this.productInformation).toBeVisible();
    };

    async expectProductNameVisible(): Promise<void> {
        await expect(this.productName).toBeVisible();
        await expect(this.productName).toHaveText(/\S/);   // at least one non-space character
    };

    async expectProductDetailsPresent(): Promise<void> {
        await expect(this.category).toHaveText(/Category:\s*\S+/);
        await expect(this.price).toHaveText(/Rs\.\s*\d+/);
        await expect(this.availability).toHaveText(/Availability:\s*\S+/);
        await expect(this.condition).toHaveText(/Condition:\s*\S+/);
        await expect(this.brand).toHaveText(/Brand:\s*\S+/);
    };

    async expectAddToCartButtonPresent(): Promise<void> {
        await expect(this.addToCartButton).toBeVisible();
    };
}