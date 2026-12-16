import {Then, When} from './fixtures';
import {generateUser} from '../utils/newUserDetails';

When('I scroll to the Subscription section in the footer', async ({homePage}) => {
    await homePage.footer.scrollToSubscription();
});

When('I subscribe with a new email address', async ({homePage}) => {
    const {email} = generateUser();
    await homePage.footer.enterValidEmailAddress(email);
    await homePage.footer.submitEmail();
});

Then('I see the subscription success message', async ({homePage}) => {
    await homePage.footer.expectSubscriptionSuccessMessage();
});

Then('the subscription email field is empty', async ({homePage}) => {
    await homePage.footer.expectSubscriptionEmailFieldEmpty();
});
