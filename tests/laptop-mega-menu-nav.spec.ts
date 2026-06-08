import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/HomePage';

test.describe('Laptop mega menu navigation', () => {
    let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        await homePage.gotoTheWebsite();
    });

    test('navigate to laptops catalog via mega menu', async ({ page }) => {
        await test.step('Verify the catalog button is visible', async () => {
            await homePage.openCatalog();
            await homePage.headerCatalogMenu.waitForPopupVisible();
        });

        await test.step('Navigate to all laptops via mega menu', async () => {
            await homePage.headerCatalogMenu.goToAllLaptops();
            await expect(page).toHaveURL(/telemart\.ua\/ua\/laptops\/?/);
        });
    });
});