import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly anyElement: Locator;
  readonly loginBtn: Locator;

  readonly logo: Locator;
  readonly heroBanner: Locator;
  readonly footer: Locator;


  constructor(page: Page) {
    super(page);
    this.anyElement = page.locator('//*').first();
    this.loginBtn = page.getByRole('button').nth(2);

    this.logo = page.locator('a[href="/ua/"], a[href="https://telemart.ua/ua/"]').first();
    this.heroBanner = page.locator('.swiper, [class*="slider"], [class*="banner"], [class*="hero"]').first();
    this.footer = page.locator('footer');
  }

  async gotoTheWebsite() {
    await this.page.goto('https://telemart.ua/ua/');
  }
}