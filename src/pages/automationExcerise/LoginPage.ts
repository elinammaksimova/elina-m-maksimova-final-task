import {Page, expect, Locator} from "@playwright/test";
import {BasePage} from "./BasePage";

export class LoginPage extends BasePage {

    readonly loginLabel: Locator;
    readonly currentUserEmailInputField: Locator;
    readonly passwordInputField: Locator;
    readonly loginButton: Locator;

    readonly nameInputField: Locator;
    readonly newUserEmailInputField: Locator;
    readonly signupButton: Locator;

    constructor(page: Page) {
        super(page);

        this.loginLabel = page.getByRole('heading', { name: 'Login to your account' });
        this.currentUserEmailInputField = page.getByTestId('login-email');
        this.passwordInputField = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.nameInputField = page.getByRole('textbox', { name: 'Name' });
        this.newUserEmailInputField = page.getByTestId('signup-email');
        this.signupButton = page.getByRole('button', { name: 'Signup' });
    };

    async expectOpened():Promise<void> {
        await expect(this.page).toHaveURL('/login');
        await expect(this.loginLabel).toBeVisible();
    };

    async startNewUserSignup(name: string, email: string): Promise<void> {
        await this.expectOpened();
        await this.nameInputField.fill(name);
        await this.newUserEmailInputField.fill(email);

        await this.signupButton.click();
    };

    async login(email: string, password: string): Promise<void> {
        await this.currentUserEmailInputField.fill(email);
        await this.passwordInputField.fill(password);
        await this.loginButton.click();
    }
}