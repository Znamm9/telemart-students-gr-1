import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage{
  readonly anyElement: Locator;
  readonly loginBtn: Locator;
  readonly catalogBtn: Locator;
  readonly buyersBtn: Locator;
  readonly shopsBtn: Locator;
  readonly saleBtn: Locator;
  readonly markdownBtn: Locator;
  readonly contactsBtn: Locator;
  readonly tradeBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.anyElement = page.locator('//*').first();
    this.loginBtn = page.getByRole('button').nth(2);
    this.catalogBtn = page.getByRole('banner').getByText('Каталог', { exact: true });
    this.buyersBtn = page.getByRole('banner').getByText('Покупцям');
    this.shopsBtn = page.getByRole('link', { name: 'Магазини' });
    this.saleBtn = page.getByRole('banner').getByRole('link', { name: 'Акції' });
    this.markdownBtn = page.getByRole('banner').getByRole('link', { name: 'Уцінка' });
    this.contactsBtn = page.getByRole('banner').getByRole('link', { name: 'Контакти' });
    this.tradeBtn = page.getByRole('link', { name: 'Trade-in', exact: true });
  }

  async gotoTheWebsite() {
    await this.page.goto('https://telemart.ua/');
  }

  async verifyLoginBtn() {
    await expect(this.loginBtn).toBeVisible();
    await this.loginBtn.click();
}

async verifyCatalogBtn() {
  await expect(this.catalogBtn).toBeVisible();
  await this.catalogBtn.click();
}

async verifyBuyersBtn() {
  await expect(this.buyersBtn).toBeVisible();
  await this.buyersBtn.click();
}

async verifyShopsBtn() {
  await expect(this.shopsBtn).toBeVisible();
  await this.shopsBtn.click();
}

async verifySaleBtn() {
  await expect(this.saleBtn).toBeVisible();
  await this.saleBtn.click();
}

async verifyMarkdownBtn() {
  await expect(this.markdownBtn).toBeVisible();
  await this.markdownBtn.click();
}

async verifyContactsBtn() {
  await expect(this.contactsBtn).toBeVisible();
  await this.contactsBtn.click();
}

async verifyTradeBtn() {
  await expect(this.tradeBtn).toBeVisible();
  await this.tradeBtn.click();
}

async clickLoginBtn() {
  await this.loginBtn.click();
}

async clickBuyersBtn() {
  await this.buyersBtn.click();
}

async clickShopsBtn() {
  await this.shopsBtn.click();
}

async clickSaleBtn() {
  await this.saleBtn.click();
}

async clickMarkdownBtn() {
  await this.markdownBtn.click();
}

async clickContactsBtn() {
  await this.contactsBtn.click();
}

async clickTradeBtn() {
  await this.tradeBtn.click();
}
}
