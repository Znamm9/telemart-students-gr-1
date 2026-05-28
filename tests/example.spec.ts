import { test, expect, chromium } from '@playwright/test';
import { HomePage } from '../page-objects/HomePage';

test('has title', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.gotoTheWebsite();

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/TELEMART/);
});

test('has at least one element', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.gotoTheWebsite();

  // Expect a title "to contain" a substring.
});

test('goto login ', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.gotoTheWebsite();
  await homePage.loginBtn.click();
  // Expect a title "to contain" a substring.
});
