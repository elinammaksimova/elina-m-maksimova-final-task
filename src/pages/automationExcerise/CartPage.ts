import {Page, expect, Locator} from "@playwright/test";
import {BasePage} from "./BasePage";

export class CartPage extends BasePage {

    readonly shoppingCartLabel: Locator;
    readonly cartIsEmptyLabel: Locator;
    readonly proceedToCheckoutButton: Locator;

    constructor(page: Page) {
        super(page);

        this.shoppingCartLabel = page.getByText('Shopping Cart');
        this.cartIsEmptyLabel = page.getByText('Cart is empty!');
        this.proceedToCheckoutButton = page.getByText('Proceed To Checkout');
    }

    async expectOpened():Promise<void> {
        await expect(this.page).toHaveURL('/view_cart');
    };

    async verifyCartAndProceed():Promise<void> {
        await this.expectOpened();
        await expect(this.cartIsEmptyLabel).not.toBeVisible();
        await expect(this.shoppingCartLabel).toBeVisible();

        await expect(this.proceedToCheckoutButton).toBeEnabled();
        await this.proceedToCheckoutButton.click();
    };
}