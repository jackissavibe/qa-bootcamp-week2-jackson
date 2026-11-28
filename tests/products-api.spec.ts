
import { test, expect } from '@playwright/test';

test('GET products API returns products successfully', async ({ request }) => {
  const response = await request.get(
    'https://api.practicesoftwaretesting.com/products'
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  // Verify that the API returned at least one product
  expect(body.data.length).toBeGreaterThan(0);

  // Verify that the first product contains a name
  expect(body.data[0]).toHaveProperty('name');
});
