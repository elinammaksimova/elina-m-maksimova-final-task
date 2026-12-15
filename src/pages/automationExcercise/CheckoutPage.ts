import {expect, Locator, Page} from "@playwright/test";
import {BasePage} from "./BasePage";
import {ShopUser} from "../../utils/newUserDetails";

export class CheckoutPage extends BasePage {

    readonly heading: Locator;
    readonly deliveryAddressHeadingLabel: Locator;
    readonly deliveryAddressField: Locator;
    readonly placeOrderButton: Locator;

    constructor(page: Page) {
        super(page);

        this.heading = page.getByRole('heading', {name: 'Address Details'});
        this.deliveryAddressHeadingLabel = page.getByRole('heading', {name: 'Your delivery address'});
        this.deliveryAddressField = page.getByRole('list').filter({has: this.deliveryAddressHeadingLabel});
        this.placeOrderButton = page.getByRole('link', {name: 'Place Order'});
    }

    async assertOnPage(): Promise<void> {
        await expect(this.page).toHaveURL('/checkout');
        await expect(this.heading).toBeVisible();
    };

    async verifyAddressAndPlaceOrder(user: ShopUser): Promise<void> {
        await this.assertOnPage();

        await expect(this.deliveryAddressField.getByRole('listitem').filter({hasText: /\S/})).toHaveText([
            'Your delivery address',
            `${user.title}. ${user.firstName} ${user.lastName}`,
            user.address1,
            `${user.city} ${user.state} ${user.zipcode}`,
            user.country,
            user.mobileNumber,
        ]);

        await this.placeOrderButton.click();
    };
}