import {Locator, Page} from "@playwright/test";
import {uniqueName} from "../utils/uniqueUserNameAndEmail";


export class Header {

    readonly homeLink: Locator;
    readonly productsLink: Locator;
    readonly cartLink: Locator;
    readonly signUpLoginLink: Locator;
    readonly logoutLink: Locator;
    readonly deleteAccountLink: Locator;
    readonly loggedInAsLabel: Locator;

    constructor(readonly page: Page) {
        this.homeLink = this.page.getByRole('link', { name: "Home" });
        this.productsLink = this.page.getByRole('link', { name: "Products" });
        this.cartLink = this.page.getByRole('link', { name: "Cart" });
        this.signUpLoginLink = this.page.getByRole('link', { name: "Signup / Login" });
        this.logoutLink = this.page.getByRole('link', { name: "Logout" });
        this.deleteAccountLink = this.page.getByRole('link', { name: "Delete" });
        this.loggedInAsLabel = this.page.getByText('Logged in as ');
    }

    async clickHomeLink(): Promise<void> {
        await this.homeLink.click();
    }

    async clickProductLink(): Promise<void> {
        await this.productsLink.click();
    }

    async clickCartLink(): Promise<void> {
        await this.cartLink.click();
    }

    async clickSignupLoginLink(): Promise<void> {
        await this.signUpLoginLink.click();
    }
}
