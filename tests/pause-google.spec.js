const{test, expect} = require('@playwright/test');

test('Pause Google Website', async ({ page }) => {

    // Step 1: Open Google
    await page.goto('https://www.google.com');

    // Step 2: Check the title of the page
    await expect(page).toHaveTitle(/Google/);

    // Step 3: Display a message in the console
    console.log('Google opened successfully');

    // Step 4: Pause execution to view the browser
    await page.pause();

});