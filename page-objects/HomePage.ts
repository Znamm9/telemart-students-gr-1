import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage{
  readonly anyElement: Locator;
  readonly loginBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.anyElement = page.locator('//*').first();
    this.loginBtn = page.getByRole('button').nth(2);
  }

  async gotoTheWebsite() {
    await this.page.goto('https://telemart.ua/');
  }
}
