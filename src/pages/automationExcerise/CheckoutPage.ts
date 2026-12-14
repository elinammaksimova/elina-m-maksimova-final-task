import {Page, expect, Locator} from "@playwright/test";
import {BasePage} from "./BasePage";
import {newUserAccountInformation} from "../../utils/newUserDetails";

export class CheckoutPage extends BasePage {

    readonly heading: Locator;
    readonly deliveryAddressHeadingLabel: Locator;
    readonly deliveryAddressField: Locator;
    readonly placeOrderButton: Locator;

    constructor(page: Page) {
        super(page);

        this.heading = page.getByRole('heading', { name: 'Address Details' });
        this.deliveryAddressHeadingLabel = page.getByRole('heading', { name: 'Your delivery address' });
        this.deliveryAddressField = page.getByRole('list').filter({ has: this.deliveryAddressHeadingLabel});
        this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });
    }

    async expectOpened():Promise<void> {
        await expect(this.page).toHaveURL('/checkout');
        await expect(this.heading).toBeVisible();
    };

    async verifyAddressAndPlaceOrder(): Promise<void> {
        await this.expectOpened();

        await expect(this.deliveryAddressField.getByRole('listitem').filter({hasText: /\S/})).toHaveText ([
            'Your delivery address',
            `${newUserAccountInformation.details.title} ${newUserAccountInformation.details.firstName} ${newUserAccountInformation.details.lastName}`,
            newUserAccountInformation.details.address,
            `${newUserAccountInformation.details.city} ${newUserAccountInformation.details.state} ${newUserAccountInformation.details.zipcode}`,
            newUserAccountInformation.details.country,
            newUserAccountInformation.details.mobileNumber,
        ]);

        await this.placeOrderButton.click();
    };
}