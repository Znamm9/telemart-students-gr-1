import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './basePage';

export class HomePage extends BasePage{
  readonly anyElement: Locator;
  readonly loginBtn: Locator;
  readonly computersInMenu: Locator;

  constructor(page: Page) {
    super(page);
    this.computersInMenu = page.getByRole('tab', { name: 'Комп\'ютери' });
    this.anyElement = page.locator('//*').first();
    this.loginBtn = page.getByRole('button').nth(2);
  }

  async clickComputersInMenu() {
    await this.computersInMenu.click();
  }

  async gotoTheWebsite() {
    await this.page.goto('https://telemart.ua/');
  }
}
