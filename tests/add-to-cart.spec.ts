import { test, expect } from '@playwright/test';

test.describe('Shopping Cart', () => {
  test('should allow a user to add a product to the shopping cart', async ({ page }) => {
    await page.goto('/');

    await page.getByText('Combination Pliers', { exact: true }).click();

    await page.locator('[data-test="add-to-cart"]').click();

    await expect(
      page.getByRole('alert')
    ).toHaveText('Product added to shopping cart.');
  });
});