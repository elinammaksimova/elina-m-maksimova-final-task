import {expect, test as base} from './base.fixture';
import {HomePage} from "../pages/automationExcercise/HomePage"
import {LoginPage} from "../pages/automationExcercise/LoginPage"
import {SignupPage} from "../pages/automationExcercise/SignupPage"
import {AccountCreatedPage} from "../pages/automationExcercise/AccountCreatedPage";
import {ProductsPage} from "../pages/automationExcercise/ProductsPage";
import {CartPage} from "../pages/automationExcercise/CartPage";
import {CheckoutPage} from "../pages/automationExcercise/CheckoutPage";
import {PaymentPage} from "../pages/automationExcercise/PaymentPage";
import {ProductDetailsPage} from "../pages/automationExcercise/ProductDetailsPage";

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
    homePage: async ({page}, use) => {
        await use(new HomePage(page))
    },

    loginPage: async ({page}, use) => {
        await use(new LoginPage(page))
    },

    signupPage: async ({page}, use) => {
        await use(new SignupPage(page))
    },

    accountCreatedPage: async ({page}, use) => {
        await use(new AccountCreatedPage(page))
    },

    productsPage: async ({page}, use) => {
        await use(new ProductsPage(page))
    },

    cartPage: async ({page}, use) => {
        await use(new CartPage(page))
    },

    checkoutPage: async ({page}, use) => {
        await use(new CheckoutPage(page))
    },

    paymentPage: async ({page}, use) => {
        await use(new PaymentPage(page))
    },

    productDetailsPage: async ({page}, use) => {
        await use(new ProductDetailsPage(page))
    }
});

export {expect};