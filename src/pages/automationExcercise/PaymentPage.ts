import {expect, Locator, Page} from "@playwright/test";
import {BasePage} from "./BasePage";
import {cardDetails} from "../../utils/cardDetails";

export class PaymentPage extends BasePage {

    readonly heading: Locator;
    readonly nameOnCardInputField: Locator;
    readonly cardNumberInputField: Locator;
    readonly cvcInputField: Locator;
    readonly expiryMonthInputField: Locator;
    readonly expiryYearInputField: Locator;
    readonly payAndConfirmOrderButton: Locator;

    readonly orderPlacedLabel: Locator;
    readonly orderIDLabel: Locator;

    constructor(page: Page) {
        super(page);

        this.heading = page.getByRole('heading', {name: 'Payment'});
        this.nameOnCardInputField = page.getByTestId('name-on-card');
        this.cardNumberInputField = page.getByTestId('card-number');
        this.cvcInputField = page.getByTestId('cvc');
        this.expiryMonthInputField = page.getByTestId('expiry-month');
        this.expiryYearInputField = page.getByTestId('expiry-year');
        this.payAndConfirmOrderButton = page.getByTestId('pay-button');

        this.orderPlacedLabel = page.getByRole('heading', {name: 'Order Placed!'});
        this.orderIDLabel = page.getByText('Order ID');
    };

    async assertOnPage(): Promise<void> {
        await expect(this.page).toHaveURL('/payment');
        await expect(this.heading).toBeVisible();
    };

    async fillPaymentInformationAndConfirmOrder(): Promise<void> {
        await this.assertOnPage();
        await this.nameOnCardInputField.fill(cardDetails.details.nameOnCard);
        await this.cardNumberInputField.fill(cardDetails.details.cardNumber);
        await this.cvcInputField.fill(cardDetails.details.cvc);
        await this.expiryMonthInputField.fill(cardDetails.details.expirationMonth);
        await this.expiryYearInputField.fill(cardDetails.details.expirationYear);

        await this.payAndConfirmOrderButton.click();
    };

    async expectOrderPlaced(): Promise<void> {
        await expect(this.orderPlacedLabel).toBeVisible();
    };

    async expectCorrectURL(): Promise<void> {
        await expect(this.page).toHaveURL(/\/payment_done\//);
    };

    async expectOrderIDLabel(): Promise<void> {
        await expect(this.orderIDLabel).toBeVisible({timeout: 5_000});
    };
}