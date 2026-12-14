import { test as base, expect } from '@playwright/test';
import { ShopApiClient } from '../utils/shopApiClient';

type ApiFixtures = {
    shopApi: ShopApiClient;
};

export const test = base.extend<ApiFixtures>({
    shopApi: async ({ request }, use) => {
        await use(new ShopApiClient(request));
    },
});

export { expect };