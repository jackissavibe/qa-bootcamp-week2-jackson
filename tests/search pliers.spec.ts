
import { test, expect } from '@playwright/test';

test('Search - Verify only pliers products are displayed', async ({ page }) => {
  await page.goto('/');

  const searchInput = page.getByRole('textbox', { name: 'Search' });
  const searchButton = page.getByRole('button', { name: 'Search' });

  await searchInput.fill('pliers');
  await searchButton.click();

  const productHeadings = page.getByRole('heading', { level: 5 });

  await expect(productHeadings).toHaveCount(4);

  const productNames = await productHeadings.allTextContents();

  for (const name of productNames) {
    expect(name.toLowerCase()).toContain('pliers');
  }
});
