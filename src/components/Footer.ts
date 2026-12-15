import {Locator, Page, expect} from "@playwright/test";

export class Footer {

    readonly page: Page;
    readonly footer: Locator;
    readonly subscriptionHeading: Locator;
    readonly subscriptionEmailInputField: Locator;
    readonly subscriptionSubmitButton: Locator;
    readonly subscriptionSuccessMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.footer = page.getByRole('contentinfo');
        this.subscriptionHeading = this.footer.getByRole('heading', { name: 'Subscription' });
        this.subscriptionEmailInputField = this.footer.getByRole('textbox', { name: 'Your email address' });
        this.subscriptionSubmitButton = this.footer.locator('#subscribe');
        this.subscriptionSuccessMessage = this.footer.getByText('You have been successfully subscribed!');
    };

    async scrollToSubscription(): Promise<void> {
        await this.subscriptionHeading.scrollIntoViewIfNeeded();
        await expect(this.subscriptionHeading).toBeInViewport();
    };

    async enterValidEmailAddress(email: string): Promise<void> {
        await this.subscriptionEmailInputField.fill(email)
    }

    async submitEmail():Promise<void> {
        await this.subscriptionSubmitButton.click();
    }

    async expectSubscriptionSuccessMessage(): Promise<void> {
        await expect(this.subscriptionSuccessMessage).toBeVisible();
    }

    async expectSubscriptionEmailFieldEmpty():Promise<void> {
        await expect(this.subscriptionEmailInputField).toHaveValue('');
    }
}
