import {APIRequestContext, APIResponse, expect} from '@playwright/test';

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

    constructor(private readonly request: APIRequestContext) {
    }

    async getProducts(): Promise<ProductsResponse> {
        const response = await this.request.get(`${this.baseUrl}/productsList`);
        expect(response.ok()).toBeTruthy();
        return await this.readJson<ProductsResponse>(response);
    }

    async searchProducts(keyword: string): Promise<ProductsResponse> {
        const response = await this.request.post(`${this.baseUrl}/searchProduct`, {
            form: {search_product: keyword},
        });
        expect(response.ok()).toBeTruthy();
        return await this.readJson<ProductsResponse>(response);
    }

    async searchProductsWithoutParameter(): Promise<MessageResponse> {
        const response = await this.request.post(`${this.baseUrl}/searchProduct`);
        expect(response.ok()).toBeTruthy();
        return await this.readJson<MessageResponse>(response);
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
        await expect(async () => {
            const response = await this.request.delete(`${this.baseUrl}/deleteAccount`, {
                form: {email, password},
            });
            const body = await this.readJson<MessageResponse>(response);
            expect(body.responseCode, `deleteAccount failed: ${body.message}`).toBe(200);
        }).toPass({intervals: [1_000, 2_000, 5_000], timeout: 20_000});
    }

    async verifyLogin(email: string, password: string): Promise<boolean> {
        const response = await this.request.post(`${this.baseUrl}/verifyLogin`, {
            form: {email, password},
        });
        const body: MessageResponse = await response.json();
        return body.responseCode === 200;
    }

    async userExists(email: string): Promise<boolean> {
        const response = await this.request.get(`${this.baseUrl}/getUserDetailByEmail`, {params: {email}});
        const body = await this.readJson<MessageResponse>(response);
        return body.responseCode === 200;
    }

    private async readJson<T>(response: APIResponse): Promise<T> {
        const text = await response.text();
        try {
            return JSON.parse(text) as T;
        } catch {
            throw new Error(
                `Expected JSON from ${response.url()} (HTTP ${response.status()}), got: ${text.slice(0, 150)}`
            );
        }
    }
}