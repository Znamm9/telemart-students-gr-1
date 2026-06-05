import { test, expect, chromium } from '@playwright/test';
import { HomePage } from '../page-objects/HomePage';
test('built PC', async ({ page }) => {

  const mainPage = new HomePage(page);


  await mainPage.gotoTheWebsite();
  await mainPage.goToBuilder();


  await page.pause();
});

test('wish list', async ({ page }) => {

  const mainPage = new HomePage(page);

  await mainPage.gotoTheWebsite();
  await mainPage.addProductToWishlist();

  await mainPage.loginwin();
  await page.pause();
});