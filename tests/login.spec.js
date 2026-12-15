import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
  // Perform authentication steps. Replace these actions with your own.
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.getByLabel('Username').fill('tomsmith');
  console.log('Username filled');
  await page.getByLabel('Password').fill('SuperSecretPassword!');
  console.log('Password filled');
  await page.pause(); // Removed for automated test run
  // await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Login' }).click();
  // Wait until the page receives the cookies.
  await page.pause();
  // Sometimes login flow sets cookies in the process of several redirects.
  // Wait for the final URL to ensure that the cookies are actually set.
  // Alternatively, you can wait until the page reaches a state where all cookies are set.

  await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible(); // logout is a link not a button

  await page.context().storageState({ path: authFile });

  await page.waitForTimeout(10000); // Wait for 10 seconds
});