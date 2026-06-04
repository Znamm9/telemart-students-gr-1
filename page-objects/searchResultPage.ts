import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";

export class SearchResultPage extends BasePage{
    readonly addToCartButtonsAll: Locator;

    constructor(page: Page) {
        super(page);
        this.addToCartButtonsAll = page.locator('.btn.btn-primary.preview-product__btn');
    }

    async clickFirstProduct() {
        await this.addToCartButtonsAll.first().click();
    }

    async clickSecondProduct() {
        await this.addToCartButtonsAll.nth(2).click();
    }
}