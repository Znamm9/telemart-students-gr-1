import { type Locator, type Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly loginBtn: Locator;
  readonly catalogBtn: Locator;
  readonly buyersBtn: Locator;
  readonly shopsBtn: Locator;
  readonly saleBtn: Locator;
  readonly markdownBtn: Locator;
  readonly contactsBtn: Locator;
  readonly tradeBtn: Locator;
  readonly forGamersBtn: Locator;
  readonly readySolutionsBtn: Locator;
  readonly forPCBuilderBTN: Locator;
  readonly forDesignersBtn: Locator;
  readonly forStreamingBtn: Locator;
  readonly forBusinessBtn: Locator;
  readonly configuration: Locator;
  readonly startBuild: Locator;
  readonly searchInput: Locator;
  readonly searchFilter: Locator;
  readonly addToWishlist: Locator;
  readonly loginWindow: Locator;

  constructor(page: Page) {
    super(page);

    this.loginBtn = page.getByRole('button').nth(2);
    this.catalogBtn = page.getByRole('banner').getByText('Каталог', { exact: true });
    this.buyersBtn = page.getByRole('banner').getByText('Покупцям');
    this.shopsBtn = page.getByRole('link', { name: 'Магазини' });
    this.saleBtn = page.getByRole('banner').getByRole('link', { name: 'Акції' });
    this.markdownBtn = page.getByRole('banner').getByRole('link', { name: 'Уцінка' });
    this.contactsBtn = page.getByRole('banner').getByRole('link', { name: 'Контакти' });
    this.tradeBtn = page.getByRole('link', { name: 'Trade-in', exact: true });
    this.forGamersBtn = page.getByRole('link', { name: 'Рішення для геймерів' });
    this.readySolutionsBtn = page.getByRole('tab', { name: 'Готові рішення' });
    this.forPCBuilderBTN = page.getByRole('tab', { name: 'Комплектуючі до ПК' });
    this.forDesignersBtn = page.getByRole('link', { name: 'Рішення для дизайнерів' });
    this.forStreamingBtn = page.getByRole('link', { name: 'Рішення для стрімінгу' });
    this.forBusinessBtn = page.getByRole('link', { name: 'Рішення для бізнесу' })

    this.configuration = page.getByRole('link', { name: 'Конфігуратор ПК Зібрати' });
    this.startBuild = page.locator('[class="btn btn-primary btn-md"]');

    this.searchInput = page.getByRole('textbox', { name: 'Я хочу знайти' });
    this.searchFilter = page.locator('#search__popular-col--queries').getByRole('link', { name: 'Ігрові ПК' })
    this.addToWishlist = page.locator('.btn.btn_ghost.product-btns__btn.product-btns__btn_favorite').first();
    this.loginWindow = page.getByRole('tab', { name: 'Bхід' });
  }


  async goToBuilder() {
    await this.configuration.waitFor({ state: 'visible', timeout: 5000 });
    await this.configuration.click();
    await this.startBuild.waitFor({ state: 'visible', timeout: 5000 });
    await this.startBuild.click();
    await expect(this.page).toHaveURL('https://telemart.ua/ua/assembly.html');
  }

  async addProductToWishlist() {
    await this.searchInput.waitFor({ state: 'visible', timeout: 5000 });
    await this.searchInput.click();

    await this.searchFilter.click();
    await this.addToWishlist.waitFor({ state: 'visible', timeout: 5000 });
    await this.addToWishlist.click();
  }
  async loginwin() {

    await expect(this.loginWindow).toBeVisible();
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

  async clickForGamesBtn() {
    await this.forGamersBtn.click();
  }

  async clickreadySolutionsBtn() {
    await this.readySolutionsBtn.click();
  }

  async clickforPCBuilderBTN() {
    await this.forPCBuilderBTN.click();
  }

  async clickforDesignersBtn() {
    await this.forDesignersBtn.click();
  }

  async clickforStreamingBtn() {
    await this.forStreamingBtn.click();
  }

  async clickforBusinessBtn() {
    await this.forBusinessBtn.click();
  }
}

