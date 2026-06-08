import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { HeaderCatalogMenu } from './components/HeaderCatalogMenu';

export class HomePage extends BasePage{
  readonly anyElement: Locator;
  readonly loginBtn: Locator;
  readonly headerCatalogMenu: HeaderCatalogMenu;

  constructor(page: Page) {
    super(page);
    this.anyElement = page.locator('//*').first();
    this.loginBtn = page.getByRole('button').nth(2);
    this.headerCatalogMenu = new HeaderCatalogMenu(page);
  }

  async gotoTheWebsite() {
    await this.page.goto('https://telemart.ua/ua/');
  }
}
