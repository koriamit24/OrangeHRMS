import { test, expect } from '@playwright/test';

test('Login Test', async ({ page }) => {

  // Navigate to app
  await page.goto('https://your-app-url.com/login');

  // Enter username
  await page.locator('#username').fill('your_username');

  // Enter password
  await page.locator('#password').fill('your_password');

  // Click login button
  await page.locator('button[type="submit"]').click();

  // Assertion after login (Dashboard/Home)
  await expect(page).toHaveURL(/.*dashboard/);

  // Optional: verify visible element after login
  await expect(page.getByText('Welcome')).toBeVisible();

});