import {expect, Locator, Page} from "@playwright/test";
import {BasePage} from "./BasePage";
import {ShopUser} from "../../utils/shopApiClient";

export class SignupPage extends BasePage {

    readonly heading: Locator;
    readonly titleMrRadioButton: Locator;
    readonly titleMrsRadioButton: Locator;
    readonly passwordInputField: Locator;
    readonly dayDropdown: Locator;
    readonly monthDropdown: Locator;
    readonly yearDropdown: Locator;
    readonly firstNameInputField: Locator;
    readonly lastNameInputField: Locator;
    readonly addressInputField: Locator;
    readonly countryDropdown: Locator;
    readonly stateInputField: Locator;
    readonly cityInputField: Locator;
    readonly zipCodeInputField: Locator;
    readonly mobileNumberInputField: Locator;
    readonly createAccountButton: Locator;

    constructor(page: Page) {
        super(page);

        this.heading = page.getByText('Enter Account Information');

        this.titleMrRadioButton = page.getByRole('radio', {name: 'Mr.'});
        this.titleMrsRadioButton = page.getByRole('radio', {name: 'Mrs.'});
        this.passwordInputField = page.getByRole('textbox', {name: 'Password'});
        this.dayDropdown = page.getByTestId('days');
        this.monthDropdown = page.getByTestId('months');
        this.yearDropdown = page.getByTestId('years');
        this.firstNameInputField = page.getByRole('textbox', {name: 'First name'});
        this.lastNameInputField = page.getByRole('textbox', {name: 'Last name'});
        this.addressInputField = page.getByTestId('address');
        this.countryDropdown = page.getByTestId('country')
        this.stateInputField = page.getByRole('textbox', {name: 'State'});
        this.cityInputField = page.getByTestId('city');
        this.zipCodeInputField = page.getByTestId('zipcode');
        this.mobileNumberInputField = page.getByRole('textbox', {name: 'Mobile Number'});

        this.createAccountButton = page.getByRole('button', {name: 'Create Account'});
    };

    async assertOnPage(): Promise<void> {
        await expect(this.page).toHaveURL('/signup');
        await expect(this.heading).toBeVisible();
    };

    async fillInformationAndSubmit(user: ShopUser): Promise<void> {
        await this.assertOnPage()
        await (user.title === 'Mr' ? this.titleMrRadioButton : this.titleMrsRadioButton).click();
        await this.passwordInputField.fill(user.password);
        await this.dayDropdown.selectOption(user.birthDay);
        await this.monthDropdown.selectOption(user.birthMonth);
        await this.yearDropdown.selectOption(user.birthYear);
        await this.firstNameInputField.fill(user.firstName);
        await this.lastNameInputField.fill(user.lastName);
        await this.addressInputField.fill(user.address1);
        await this.countryDropdown.selectOption(user.country);
        await this.stateInputField.fill(user.state);
        await this.cityInputField.fill(user.city);
        await this.zipCodeInputField.fill(user.zipcode);
        await this.mobileNumberInputField.fill(user.mobileNumber);

        await this.createAccountButton.click();
    };
}