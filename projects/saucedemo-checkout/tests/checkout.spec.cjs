const { test, expect } = require('@playwright/test');

const product = 'Sauce Labs Backpack';
const buyer = {
  'First Name': 'Demo',
  'Last Name': 'Buyer',
  'Zip/Postal Code': '12345'
};

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
  await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.getByRole('button', { name: /^Cart, 1 items?$/ }).click();
  await expect(page.getByText(product, { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Checkout', exact: true }).click();
});

test('blocks checkout when a required field is missing', async ({ page }) => {
  await page.getByRole('textbox', { name: 'Last Name' }).fill(buyer['Last Name']);
  await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill(buyer['Zip/Postal Code']);
  await page.getByRole('button', { name: 'Continue', exact: true }).click();

  await expect(page.getByText('Error: First Name is required')).toBeVisible();
  await expect(page.getByRole('form', { name: 'Checkout information' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Finish', exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /^Cart, 1 items?$/ })).toBeVisible();
});

test('keeps the selected item and totals consistent through confirmation', async ({ page }) => {
  for (const [field, value] of Object.entries(buyer)) {
    await page.getByRole('textbox', { name: field }).fill(value);
  }
  await page.getByRole('button', { name: 'Continue', exact: true }).click();

  await expect(page.getByText('Checkout: Overview', { exact: true })).toBeVisible();
  await expect(page.getByText(product, { exact: true })).toBeVisible();
  await expect(page.getByText('$29.99', { exact: true })).toBeVisible();
  await expect(page.getByText('Item total: $29.99', { exact: true })).toBeVisible();
  await expect(page.getByText('Tax: $2.40', { exact: true })).toBeVisible();
  await expect(page.getByText('Total: $32.39', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Finish', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
});
