import {expect, Page} from "@playwright/test";
import {BasePage} from "./BasePage";

export class HomePage extends BasePage {

    constructor(page: Page) {
        super(page);
    };

    async open(): Promise<void> {
        await this.page.goto('/');
    };

    async expectOpened(): Promise<void> {
        await this.open();
        await expect(this.page).toHaveURL('/');
    };

    async openSignupLogin(): Promise<void> {
        await this.header.clickSignupLoginLink();
    };

    async openProducts(): Promise<void> {
        await this.header.clickProductLink();
    };

    async expectLoggedIn(name: string): Promise<void> {
        await expect(this.header.loggedInAsLabel).toBeVisible();
        await expect(this.header.loggedInAsLabel).toContainText(`Logged in as ${name}`);
    };
}