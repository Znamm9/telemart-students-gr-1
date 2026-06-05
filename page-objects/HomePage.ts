import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage{
  readonly anyElement: Locator;
  readonly loginBtn: Locator;
  readonly forGamersBtn: Locator;
  readonly readySolutionsBtn: Locator;
  readonly forGamersPCBuilderBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.anyElement = page.locator('//*').first();
    this.loginBtn = page.getByRole('button').nth(2);
    this.forGamersBtn = page.getByRole('link', { name: 'Рішення для геймерів' });
    this.readySolutionsBtn = page.getByRole('tab', { name: 'Готові рішення' });
    this.forGamersPCBuilderBtn = page.getByRole('link', { name: 'Конфігуратор ПК для геймерів' });
  }

  async gotoTheWebsite() {
    await this.page.goto('https://telemart.ua/');
  }

  async clickForGamersBtn() { 
    await this.forGamersBtn.click();
  }

  async clickReadySolutionsBtn() {
    await this.readySolutionsBtn.click();
  }
}
