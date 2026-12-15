import {expect, Locator, Page} from "@playwright/test";
import {BasePage} from "./BasePage";
import {parsePrice, Product} from "../../utils/product";

export class CartPage extends BasePage {

    readonly shoppingCartLabel: Locator;
    readonly cartIsEmptyLabel: Locator;
    readonly proceedToCheckoutButton: Locator;
    readonly cartRows: Locator;
    readonly productNameLabels: Locator;
    readonly productPriceLabels: Locator;
    readonly productQuantities: Locator;
    readonly productTotals: Locator;
    readonly deleteButton: Locator;

    constructor(page: Page) {
        super(page);

        this.shoppingCartLabel = page.getByText('Shopping Cart');
        this.cartIsEmptyLabel = page.getByText('Cart is empty!');
        this.proceedToCheckoutButton = page.getByText('Proceed To Checkout');
        this.cartRows = page.getByRole('table').getByRole('row').filter({has: page.getByRole('img', {name: 'Product Image'})});
        this.productNameLabels = this.cartRows.getByRole('heading', {level: 4});
        this.productPriceLabels = this.cartRows.locator('.cart_price p');
        this.productQuantities = this.cartRows.getByRole('button');
        this.productTotals = this.cartRows.locator('.cart_total_price');
        this.deleteButton = page.locator('.cart_quantity_delete')
    }

    async open(): Promise<void> {
        await this.page.goto('/view_cart');
    };

    async assertOnPage(): Promise<void> {
        await expect(this.page).toHaveURL('/view_cart');
    };

    async verifyCartAndProceed(): Promise<void> {
        await this.assertOnPage();
        await expect(this.cartIsEmptyLabel).not.toBeVisible();
        await expect(this.shoppingCartLabel).toBeVisible();

        await expect(this.proceedToCheckoutButton).toBeEnabled();
        await this.proceedToCheckoutButton.click();
    };

    async expectRowsInProductTable(count: number): Promise<void> {
        await expect(this.cartRows).toHaveCount(count);
    };

    async expectCorrectProductInformation(products: Product[]): Promise<void> {
        await expect(this.productNameLabels).toHaveText(products.map(p => p.name));
        await expect(this.productPriceLabels).toHaveText(products.map(p => `Rs. ${p.price}`));
        await expect(this.productQuantities).toHaveText(products.map(() => '1'));
        await expect(this.productTotals).toHaveText(products.map(p => `Rs. ${p.price}`));
    };

    async expectCorrectCartSum(products: Product[]): Promise<void> {
        const expectedSum = products.reduce((sum, p) => sum + p.price, 0);
        const lineTotals = await this.productTotals.allInnerTexts();
        const actualSum = lineTotals.reduce((sum, t) => sum + parsePrice(t), 0);
        expect(actualSum).toBe(expectedSum);
    };

    async removeAnItem(index: number): Promise<string> {
        const rowsBefore = await this.cartRows.count();
        const name = (await this.productNameLabels.nth(index).innerText()).trim();

        await this.deleteButton.nth(index).click();
        await expect.poll(() => this.cartRows.count()).toBe(rowsBefore - 1);

        return name;
    }

    async expectCartEmpty(): Promise<void> {
        if (await this.cartRows.count() === 0) {
            await expect(this.cartIsEmptyLabel).toBeVisible();
            await expect(this.cartIsEmptyLabel).toContainText('Cart is empty!');
        }
    }

    async expectProductRemoved(name: string): Promise<void> {
        await expect(this.productNameLabels.filter({hasText: name})).toHaveCount(0);
    };
}