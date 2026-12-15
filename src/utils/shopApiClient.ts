import { APIRequestContext, expect } from '@playwright/test';

export type ProductCategory = {
    usertype: { usertype: string };
    category: string;
};

export type ApiProduct = {
    id: number;
    name: string;
    price: string;
    brand: string;
    category: ProductCategory;
};

export type ProductsResponse = {
    responseCode: number;
    products: ApiProduct[];
};

export type MessageResponse = {
    responseCode: number;
    message: string;
};

export type ShopUser = {
    name: string;
    email: string;
    password: string;
    title: 'Mr' | 'Mrs';
    birthDay: string;
    birthMonth: string;
    birthYear: string;
    firstName: string;
    lastName: string;
    company: string;
    address1: string;
    address2: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
};

export class ShopApiClient {
    private readonly baseUrl = 'https://automationexercise.com/api';

    constructor(private readonly request: APIRequestContext) {}

    async getProducts(): Promise<ProductsResponse> {
        const response = await this.request.get(`${this.baseUrl}/productsList`);
        expect(response.ok()).toBeTruthy();
        return await response.json();
    }

    async searchProducts(keyword: string): Promise<ProductsResponse> {
        const response = await this.request.post(`${this.baseUrl}/searchProduct`, {
            form: { search_product: keyword },
        });
        expect(response.ok()).toBeTruthy();
        return await response.json();
    }

    async searchProductsWithoutParameter(): Promise<MessageResponse> {
        const response = await this.request.post(`${this.baseUrl}/searchProduct`);
        expect(response.ok()).toBeTruthy();
        return await response.json();
    }

    async createAccount(user: ShopUser): Promise<void> {
        const response = await this.request.post(`${this.baseUrl}/createAccount`, {
            form: {
                name: user.name,
                email: user.email,
                password: user.password,
                title: user.title,
                birth_date: user.birthDay,
                birth_month: user.birthMonth,
                birth_year: user.birthYear,
                firstname: user.firstName,
                lastname: user.lastName,
                company: user.company,
                address1: user.address1,
                address2: user.address2,
                country: user.country,
                state: user.state,
                city: user.city,
                zipcode: user.zipcode,
                mobile_number: user.mobileNumber,
            },
        });
        const body: MessageResponse = await response.json();
        expect(body.responseCode, `createAccount failed: ${body.message}`).toBe(201);
    }

    async deleteAccount(email: string, password: string): Promise<void> {
        const response = await this.request.delete(`${this.baseUrl}/deleteAccount`, {
            form: { email, password },
        });
        const body: MessageResponse = await response.json();
        expect(body.responseCode, `deleteAccount failed: ${body.message}`).toBe(200);
    }

    async verifyLogin(email: string, password: string): Promise<boolean> {
        const response = await this.request.post(`${this.baseUrl}/verifyLogin`, {
            form: { email, password },
        });
        const body: MessageResponse = await response.json();
        return body.responseCode === 200;
    }
}