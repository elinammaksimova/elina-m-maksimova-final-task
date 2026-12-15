import {ShopUser} from './shopApiClient';
import {uniqueEmail, uniqueName} from './uniqueUserNameAndEmail';

export function generateUser(): ShopUser {
    const id = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

    return {
        name: uniqueName(),
        email: uniqueEmail(),
        password: `Pw-${id}-${Math.random().toString(36).slice(2, 8)}`,
        title: 'Mrs',
        birthDay: '25',
        birthMonth: 'August',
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