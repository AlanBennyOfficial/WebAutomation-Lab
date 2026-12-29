import { test, expect } from '@playwright/test';

test('search and filter products', async ({ page }) => {
//   await page.goto('https://www.automationexercise.com/');
//   await page.waitForLoadState('democontentloaded', { timeout: 6000 });



  // Click on the 'Products' link in the header
  await page.getByRole('link', { name: /products/i }).click();

  // Wait for the products list to load
  const productsContainer = page.locator('.features_items');
  await expect(productsContainer).toBeVisible();

  // Search for "Dress"
  await page.locator('#search_product').fill('Dress');
  await page.locator('#submit_search').click();

  // Wait for the results heading to switch to "Searched Products"
  await expect(productsContainer.getByRole('heading', { name: /searched products/i })).toBeVisible();

  // Verify at least one result is returned and inspect/assert each card
  const productCards = productsContainer.locator('.productinfo');
  await expect(productCards.first()).toBeVisible();

  const cards = await productCards.all();
  expect(cards.length).toBeGreaterThan(0);

  for (const card of cards) {
    const text = (await card.textContent())?.replace(/\s+/g, ' ').trim() ?? '';
    console.log(text);
    await expect(card).toContainText(/dress/i);
  }
});
