import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly anyElement: Locator;
  readonly loginBtn: Locator;
  readonly catalogBtn: Locator;
  readonly catalogPanel: Locator;

  constructor(page: Page) {
    super(page);
    this.anyElement = page.locator('//*').first();
    this.loginBtn = page.getByRole('button').nth(2);
    this.catalogBtn = page.getByRole('banner').getByText('Каталог', { exact: true })
    this.catalogPanel = page.locator('.catalog-box__dropdown').first()
  }

  async clickCatalog() {
    await this.catalogBtn.click();
  }

  async gotoTheWebsite() {
    await this.page.goto('https://telemart.ua/');
  }
}
