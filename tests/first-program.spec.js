const {test, expect} = require('@playwright/test');

test('My First Playwright Test', async ({ page }) => {
    // Open Google
    await page.goto('https://www.google.com');

    // verify the title of the page
    await expect(page).toHaveTitle(/Google/);

    console.log('Google opened successfully');

});