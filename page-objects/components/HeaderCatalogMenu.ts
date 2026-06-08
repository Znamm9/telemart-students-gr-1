import {type Locator, type Page } from '@playwright/test';


export class HeaderCatalogMenu {
  readonly catalogBtn: Locator;
  readonly popup: Locator;
  readonly laptopsTab: Locator;
  readonly allLaptopsLink: Locator;

  constructor(private readonly page: Page) {
    this.catalogBtn = page.getByRole('banner').getByText('Каталог', { exact: true });
    this.popup = page.locator('.catalog-box__dropdown');
    this.laptopsTab = this.popup.getByRole('tab', { name: 'Ноутбуки' });
    this.allLaptopsLink = this.popup.getByRole('link', { name: 'Усі ноутбуки' }).first();
  }

  async open() {
    await this.catalogBtn.click();
    await this.popup.first().waitFor({ state: 'visible' });
  }

  async goToAllLaptops() {
    await this.open();
    await this.laptopsTab.first().hover();
    await this.allLaptopsLink.click();
  }
}
