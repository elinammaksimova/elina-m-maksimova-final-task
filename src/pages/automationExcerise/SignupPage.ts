import {Page, expect, Locator} from "@playwright/test";
import {BasePage} from "./BasePage";
import {newUserAccountInformation} from "../../utils/newUserDetails";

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

        this.titleMrRadioButton = page.getByRole('radio', { name: 'Mr.' });
        this.titleMrsRadioButton = page.getByRole('radio', { name: 'Mrs.' });
        this.passwordInputField = page.getByRole('textbox', { name: 'Password' });
        this.dayDropdown = page.getByTestId('days');
        this.monthDropdown = page.getByTestId('months');
        this.yearDropdown = page.getByTestId('years');
        this.firstNameInputField = page.getByRole('textbox', { name: 'First name' });
        this.lastNameInputField = page.getByRole('textbox', { name: 'Last name' });
        this.addressInputField = page.getByTestId('address');
        this.countryDropdown = page.getByTestId('country')
        this.stateInputField = page.getByRole('textbox', { name: 'State' });
        this.cityInputField = page.getByTestId('city');
        this.zipCodeInputField = page.getByTestId('zipcode');
        this.mobileNumberInputField = page.getByRole('textbox', { name: 'Mobile Number' });

        this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
    };

    async expectOpened():Promise<void> {
        await expect(this.page).toHaveURL('/signup');
        await expect(this.heading).toBeVisible();
    };

    async fillInformationAndSubmit():Promise<void> {
        await this.expectOpened()
        await this.titleMrsRadioButton.click();
        await this.passwordInputField.fill(newUserAccountInformation.details.password);
        await this.dayDropdown.selectOption(newUserAccountInformation.details.day);
        await this.monthDropdown.selectOption(newUserAccountInformation.details.month);
        await this.yearDropdown.selectOption(newUserAccountInformation.details.year);
        await this.firstNameInputField.fill(newUserAccountInformation.details.firstName);
        await this.lastNameInputField.fill(newUserAccountInformation.details.lastName);
        await this.addressInputField.fill(newUserAccountInformation.details.address);
        await this.countryDropdown.selectOption(newUserAccountInformation.details.country);
        await this.stateInputField.fill(newUserAccountInformation.details.state);
        await this.cityInputField.fill(newUserAccountInformation.details.city);
        await this.zipCodeInputField.fill(newUserAccountInformation.details.zipcode);
        await this.mobileNumberInputField.fill(newUserAccountInformation.details.mobileNumber);

        await this.createAccountButton.click();
    };
}