import { test, expect } from '@playwright/test';

test('customer can navigate from home to checkout', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await expect(page.getByText('TechStore Demo')).toBeVisible();

  await page.getByRole('link', { name: 'Catalog' }).click();
  await expect(page.getByText('Browse featured technology products')).toBeVisible();

  await page.getByRole('link', { name: 'Cart' }).click();
  await expect(page.getByText('Order summary')).toBeVisible();

  await page.getByRole('link', { name: 'Checkout' }).click();
  await expect(page.getByText('Finalize payment and delivery details')).toBeVisible();
});

// Made with Bob
