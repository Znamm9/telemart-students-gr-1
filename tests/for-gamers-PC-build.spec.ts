import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/HomePage';

test('PC build button is visible in for gamers page', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.gotoTheWebsite();
    await homePage.clickForGamersBtn();
    await expect(page).toHaveURL('https://telemart.ua/ua/main-for-gamers.html');
    await homePage.clickReadySolutionsBtn();
    await expect(homePage.forGamersPCBuilderBtn).toBeVisible();
});