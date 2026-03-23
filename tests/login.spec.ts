import { test, expect } from '@playwright/test';

test.describe('Login Automation Test Cases', () => {
  test('Test Case 1: Successful Login', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/login');
    await expect(page).toHaveURL(/.*login/);

    await page.locator('#username').fill('practice');
    await page.locator('#password').fill('SuperSecretPassword!');
    await page.locator('button#submit-login').click();

    await expect(page).toHaveURL(/.*\/secure/);
    await expect(page.locator('text=You logged into a secure area!')).toBeVisible();
    await expect(page.locator('a:has-text("Logout"), button:has-text("Logout"), a:has-text("Log out")').first()).toBeVisible();
  });

  test('Test Case 2: Invalid Username', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/login');
    await expect(page).toHaveURL(/.*login/);

    await page.locator('#username').fill('wrongUser');
    await page.locator('#password').fill('SuperSecretPassword!');
    await page.locator('button#submit-login').click();

    await expect(page.locator('#flash, .alert, #error').first()).toContainText(/invalid/i);
    await expect(page).toHaveURL(/.*login/);
  });

  test('Test Case 3: Invalid Password', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/login');
    await expect(page).toHaveURL(/.*login/);

    await page.locator('#username').fill('practice');
    await page.locator('#password').fill('WrongPassword');
    await page.locator('button#submit-login').click();

    await expect(page.locator('#flash, .alert, #error').first()).toContainText(/invalid/i);
    await expect(page).toHaveURL(/.*login/);
  });
});
