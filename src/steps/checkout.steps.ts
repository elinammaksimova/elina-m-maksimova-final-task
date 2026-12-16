import {Then, When} from './fixtures';

Then('the delivery address matches my registration details and I place the order', async ({checkoutPage, testUser}) => {
    await checkoutPage.verifyAddressAndPlaceOrder(testUser);
});

When('I pay with the test card and confirm the order', async ({paymentPage}) => {
    await paymentPage.fillPaymentInformationAndConfirmOrder();
});

Then('I see that the order was placed', async ({paymentPage}) => {
    await paymentPage.expectOrderPlaced();
});

Then('the order ID is shown on the confirmation page', async ({paymentPage}) => {
    await paymentPage.expectOrderIDLabel();
});
