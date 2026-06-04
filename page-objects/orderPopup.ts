import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage"

export class OrderPopup extends BasePage{
    readonly orderPopup: Locator;
    readonly closePopupButton: Locator;

    constructor(page: Page) {
        super(page);
        this.orderPopup = page.getByRole('link', { name: 'Оформити замовлення' });
        this.closePopupButton = page.locator('//button[@aria-label="Close"]');
    }

    async closePopup() {
        await this.closePopupButton.click();
    }

    async clickOrderPopup() {
        await this.orderPopup.click();
    }

    async chreckOrderPopup() {
        await this.page.waitForTimeout(2000);
        const result = await this.orderPopup.isVisible();
        return result;
    }

    async getItemsNumInCart() {
        return await this.page.locator('.header-basket__quan').innerText();
    }
}