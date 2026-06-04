import { expect, test } from '@playwright/test';
import { HomePage } from '../page-objects/homePage';
import { ComputersPage } from '../page-objects/computersPage';
import { SearchResultPage } from '../page-objects/searchResultPage';
import { OrderPopup } from '../page-objects/orderPopup';

test('has title', async ({ page }) => {
    const homePage = new HomePage(page);
    const computersPage = new ComputersPage(page);
    const searchResultPage = new SearchResultPage(page);
    const orderPopup = new OrderPopup(page);
    
    await homePage.gotoTheWebsite();
    await homePage.clickComputersInMenu();
    await computersPage.clickGamingPC();
    await page.waitForTimeout(2000);
    await searchResultPage.clickFirstProduct();
    await expect(await orderPopup.chreckOrderPopup()).toBeTruthy();
    await orderPopup.closePopup();
    await expect(await orderPopup.getItemsNumInCart()).toBe("1");
});