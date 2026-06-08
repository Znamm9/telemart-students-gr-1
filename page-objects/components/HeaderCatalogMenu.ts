import { type Locator, type Page } from '@playwright/test';


export class HeaderCatalogMenu {
  readonly popup: Locator;
  readonly laptopsTab: Locator;
  readonly allLaptopsLink: Locator;

  constructor(private readonly page: Page) {
    this.popup = page.locator('.catalog-box__dropdown');
    this.laptopsTab = this.popup.getByRole('tab', { name: 'Ноутбуки' });
    this.allLaptopsLink = this.popup.getByRole('link', { name: 'Усі ноутбуки' }).first();
  }

  async waitForPopupVisible() {
    await this.popup.first().waitFor({ state: 'visible' });
  }

  async goToAllLaptops() {
    await this.waitForPopupVisible();
    await this.laptopsTab.first().hover();
    await this.allLaptopsLink.click();
  }
}
