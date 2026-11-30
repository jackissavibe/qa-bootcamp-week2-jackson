
import { test, expect } from '@playwright/test';

const API = 'https://api.practicesoftwaretesting.com';
const headers = { Accept: 'application/json' };

let createdCartId: string | undefined;

// Delete the created cart after each test
test.afterEach(async ({ request }) => {
  if (createdCartId) {
    const response = await request.delete(
      `${API}/carts/${createdCartId}`,
      { headers }
    );

    expect(response.status()).toBe(204);

    createdCartId = undefined;
  }
});

// Test 1: GET products
test('GET products API returns products successfully', async ({ request }) => {
  const response = await request.get(`${API}/products`, { headers });

  expect(response.status()).toBe(200);

  const body = await response.json();

  // Verify that the API returned at least one product
  expect(body.data.length).toBeGreaterThan(0);

  // Verify that the first product contains a name
  expect(body.data[0]).toHaveProperty('name');
});

// Test 2: Create a cart and add a product
test('POST cart API creates a cart and adds a product', async ({ request }) => {

  // Retrieve available products
  const productsResponse = await request.get(`${API}/products`, { headers });

  expect(productsResponse.status()).toBe(200);

  const productsBody = await productsResponse.json();

  // Dynamically obtain a product ID
  const productId = productsBody.data[0].id;

  expect(productId).toBeTruthy();

  // Create a new cart
  const cartResponse = await request.post(`${API}/carts`, { headers });

  expect(cartResponse.status()).toBe(201);

  const cartId = (await cartResponse.json()).id;

  // Store cart ID for cleanup
  createdCartId = cartId;

  // Add product to the cart
  const addProductResponse = await request.post(
    `${API}/carts/${cartId}`,
    {
      headers,
      data: {
        product_id: productId,
        quantity: 1
      }
    }
  );

  expect(addProductResponse.status()).toBe(200);

  const addProductBody = await addProductResponse.json();

  expect(addProductBody).toHaveProperty('result');

  // Read the cart to verify the product was added
  const getCartResponse = await request.get(
    `${API}/carts/${cartId}`,
    { headers }
  );

  expect(getCartResponse.status()).toBe(200);

  const cartBody = await getCartResponse.json();

  expect(cartBody.cart_items).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        product_id: productId
      })
    ])
  );
});

// Test 3: Request a non-existent cart
test('GET cart API returns 404 for a non-existent cart', async ({ request }) => {
  const response = await request.get(
    `${API}/carts/INVALID_CART_ID_123`,
    { headers }
  );

  expect(response.status()).toBe(404);

  const body = await response.json();

  console.log('404 response:', body);

  // Verify the API returned an error message
  expect(body.message).toBe('Requested item not found');
});
