import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/HomePage';

test.describe('Telemart | Головна сторінка — UI елементи', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.gotoTheWebsite();
  });

  test('Заголовок сторінки містить "TELEMART"', async ({ page }) => {
    await expect(page).toHaveTitle(/TELEMART/i);
  });

  test('Головний банер відображається', async () => {
    await expect(homePage.heroBanner).toBeVisible();
  });

  test('Footer присутній на сторінці', async () => {
    await expect(homePage.footer).toBeVisible();
  });

  
  test('Клік по логотипу повертає на головну', async ({ page }) => {
    await page.goto('https://telemart.ua/ua/laptops/');
    await homePage.logo.click();
    await expect(page).toHaveURL('https://telemart.ua/ua/');
  });


  test('Посилання на "Акції" веде на правильну сторінку', async ({ page }) => {
    const promotionsLink = page.locator('a[href*="/ua/promotions/"]').first();
    await promotionsLink.click();
    await expect(page).toHaveURL('https://telemart.ua/ua/promotions/trade-in-general.html');
  });
});

