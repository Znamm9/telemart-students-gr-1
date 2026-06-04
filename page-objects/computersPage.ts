import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";

export class ComputersPage extends BasePage{
    readonly gamingPC: Locator;

    constructor(page: Page) {
        super(page);
        this.gamingPC = page.locator('#catalog-414-1').getByRole('link', { name: 'Ігрові ПК' });
    }

    async clickGamingPC() {
        await this.gamingPC.click();
    }
}
