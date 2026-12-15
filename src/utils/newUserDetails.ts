import { ShopUser } from './shopApiClient';
import { uniqueName, uniqueEmail } from './uniqueUserNameAndEmail';

export const newUserAccountInformation = {
    details: {
        title: 'Mrs.',
        password: 'Password123!',
        day: '25',
        month: 'August',
        year: '1995',
        firstName: 'Joanna',
        lastName: 'Doe',
        address: '98 Harmon Cove Tower',
        country: 'United States',
        state: 'New York',
        city: 'Secaucus',
        zipcode: '07094',
        mobileNumber: '+1-543-348-9337'
    }
}

export function createTestUser(): ShopUser {
    return {
        name: uniqueName(),
        email: uniqueEmail(),
        password: 'Test12345!',
        title: 'Mrs',
        birthDay: '10',
        birthMonth: 'May',
        birthYear: '1995',
        firstName: 'Joanna',
        lastName: 'Doe',
        company: '',
        address1: '98 Harmon Cove Tower',
        address2: '',
        country: 'United States',
        state: 'New York',
        city: 'Secaucus',
        zipcode: '07094',
        mobileNumber: '+1-543-348-9337',
    };
}