// 29-12-2026
const {test, expect} = require('@playwright/test');

test('Dynamic Dropdown Test', async ({ page }) => {
  
    // Step 1: Open the dynamic dropdown page
    await page.goto('https://demoqa.com/select-menu');
    
    console.log('Page opened successfully');

    // Step 2: Select an option from the dynamic dropdown
    const dropdown = page.locator('#oldSelectMenu');
    
    // Step 3: Select Green from the dropdown
    await dropdown.selectOption({ label: 'Green' });
    
    console.log('Selected Green from the dropdown');

    // Step 4: Verify that the selected option
    await expect(dropdown).toHaveValue('2'); // Assuming 'Green' has a value of '2'
    console.log('Verified that Green is selected');

    await page.waitForTimeout(5000);
});
