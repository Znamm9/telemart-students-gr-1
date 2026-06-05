import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/HomePage';

test('has title', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.gotoTheWebsite();
  await homePage.clickCatalog();
  await expect(homePage.catalogPanel).toBeVisible();
});

