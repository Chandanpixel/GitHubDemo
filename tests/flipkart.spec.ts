import {test, expect} from '@playwright/test';

test.describe('Flipkart', () => {
    test('homepage has title', async ({page}) => {
        await page.goto('https://www.flipkart.com');
        await expect(page).toHaveTitle(/Flipkart/);
    });
});