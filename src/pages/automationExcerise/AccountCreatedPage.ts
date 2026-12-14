import {Page, expect, Locator} from "@playwright/test";
import {BasePage} from "./BasePage";

export class AccountCreatedPage extends BasePage {

    readonly heading: Locator;
    readonly confirmationText: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        super(page);

        this.heading = page.getByRole('heading', { name: 'Account Created!' });
        this.confirmationText = page.getByText('Congratulations!');
        this.continueButton = page.getByTestId('continue-button');
    };

    async expectOpened(): Promise<void> {
        await expect(this.page).toHaveURL('/account_created');
    };

    async verifyAccountCreatedAndContinue(): Promise<void> {
        await this.expectOpened();
        await expect(this.heading).toBeVisible();
        await expect(this.confirmationText).toBeVisible();

        await this.continueButton.click();
    };
}