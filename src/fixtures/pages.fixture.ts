import {test as base, expect } from './base.fixture';
import {HomePage} from "../pages/automationExcerise/HomePage"
import {LoginPage} from "../pages/automationExcerise/LoginPage"
import {SignupPage} from "../pages/automationExcerise/SignupPage"
import {AccountCreatedPage} from "../pages/automationExcerise/AccountCreatedPage";
import {ProductsPage} from "../pages/automationExcerise/ProductsPage";
import {CartPage} from "../pages/automationExcerise/CartPage";
import {CheckoutPage} from "../pages/automationExcerise/CheckoutPage";
import {PaymentPage} from "../pages/automationExcerise/PaymentPage";
import {ProductDetailsPage} from "../pages/automationExcerise/ProductDetailsPage";

type PageObjects = {
    homePage: HomePage,
    loginPage: LoginPage,
    signupPage: SignupPage,
    accountCreatedPage: AccountCreatedPage,
    productsPage: ProductsPage,
    cartPage: CartPage,
    checkoutPage: CheckoutPage,
    paymentPage: PaymentPage,
    productDetailsPage: ProductDetailsPage,
}

export const test = base.extend<PageObjects>({
    homePage: async({ page }, use) => {
        await use(new HomePage(page))
    },

    loginPage: async({ page }, use) => {
        await use(new LoginPage(page))
    },

    signupPage: async({ page }, use) => {
        await use(new SignupPage(page))
    },

    accountCreatedPage: async({ page }, use) => {
        await use(new AccountCreatedPage(page))
    },

    productsPage: async({ page }, use) => {
        await use(new ProductsPage(page))
    },

    cartPage: async({ page }, use) => {
        await use(new CartPage(page))
    },

    checkoutPage: async({ page }, use) => {
        await use(new CheckoutPage(page))
    },

    paymentPage: async({ page }, use) => {
        await use(new PaymentPage(page))
    },

    productDetailsPage: async({ page }, use) => {
        await use(new ProductDetailsPage(page))
    }
});

export { expect };