import { test, expect } from '@playwright/test';

test.describe('Shopping Cart', () => {
  test('should allow a user to add a product to the shopping cart', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: /^Combination Pliers/ }).click();

    await expect(
      page.getByRole('heading', { name: 'Combination Pliers', level: 1 })
    ).toBeVisible();

    await page.locator('[data-test="add-to-cart"]').click();

    await expect(
      page.getByRole('alert')
    ).toHaveText('Product added to shopping cart.');

    // Open the shopping cart.
    await page.locator('[data-test="nav-cart"]').click();

    // Find the row containing Combination Pliers.
    const productRow = page.getByRole('row').filter({
      hasText: 'Combination Pliers',
    });

    // Verify that the product appears in the cart.
    await expect(productRow).toBeVisible();

  });
});
