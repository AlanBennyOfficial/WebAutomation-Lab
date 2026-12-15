import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
  // Perform authentication steps. Replace these actions with your own.
  await page.goto('https://demoqa.com/automation-practice-form');
  await page.getByRole('input', { name: 'firstName' }).fill("John");
  await page.getByRole('input', { name: 'lastName' }).fill("Doe");

  console.log('Name filled');

  await page.getByRole('input', { name: 'email' }).fill("john.doe@example.com");
  await page.getByRole('input', { name: 'gender' }).check("Male");
  await page.getByRole('input', { name: 'userNumber' }).fill("1234567890");
  await page.getByRole('input', { name: 'dateOfBirthInput' }).fill("01 Jan 1990");

// -----------------------------------------------------------------------------------
  await page.pause(); // Removed for automated test run
  // await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Login' }).click();

  await page.pause();

  await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible(); // logout is a link not a button

  await page.context().storageState({ path: authFile });

  await page.waitForTimeout(10000); // Wait for 10 seconds
});