import { type Locator, type Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { HeaderCatalogMenu } from './components/HeaderCatalogMenu';

export class HomePage extends BasePage {
  readonly loginBtn: Locator;
  readonly headerCatalogMenu: HeaderCatalogMenu;
  readonly configuration: Locator;
  readonly startBuild: Locator;
  readonly searchInput: Locator;
  readonly searchFilter: Locator;
  readonly addToWishlist: Locator;
  readonly loginWindow: Locator;
  readonly catalogBtn: Locator;

  constructor(page: Page) {
    super(page);

    this.catalogBtn = page.getByRole('banner').getByText('Каталог', { exact: true });

    this.loginBtn = page.getByRole('button').nth(2);
    this.headerCatalogMenu = new HeaderCatalogMenu(page);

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

  async openCatalog() {
    await this.catalogBtn.click();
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

  async gotoTheWebsite() {
    await this.page.goto('https://telemart.ua/ua/');
  }
}