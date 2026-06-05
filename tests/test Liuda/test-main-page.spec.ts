import { test, expect, chromium } from '@playwright/test';
import { HomePage } from '../../page-objects/HomePage';

test.describe('Verify buttons on main page', () => {

    test('Verify login button', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.gotoTheWebsite();
        await homePage.verifyLoginBtn();
    });

    test('Verify buyers button', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.gotoTheWebsite();
        await homePage.verifyBuyersBtn();
    });

    test('Verify shops button', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.gotoTheWebsite();
        await homePage.verifyShopsBtn();
    });

    test('Verify sale button', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.gotoTheWebsite();
        await homePage.verifySaleBtn();
    });

    test('Verify markdown button', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.gotoTheWebsite();
        await homePage.verifyMarkdownBtn();
    })

    test('Verify contacts button', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.gotoTheWebsite();
        await homePage.verifyContactsBtn();
    });

    test('Verify trade button', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.gotoTheWebsite();
        await homePage.verifyTradeBtn();
    });
});

test.describe('Click buttons on main page', () => {

    test('Click login button', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.gotoTheWebsite();
    await homePage.clickLoginBtn();

});
    
test('Click buyers button', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.gotoTheWebsite();
    await homePage.clickBuyersBtn();
});

test('Click shops button', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.gotoTheWebsite();
    await homePage.clickBuyersBtn();
});

test('Click sale button', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.gotoTheWebsite();
    await homePage.clickSaleBtn();

});

test('Click markdown button', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.gotoTheWebsite();
    await homePage.clickMarkdownBtn();
});

test('Click contscts button', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.gotoTheWebsite();
    await homePage.clickContactsBtn();
});

test('Click trade button', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.gotoTheWebsite();
    await homePage.clickTradeBtn();
}); 
}); 