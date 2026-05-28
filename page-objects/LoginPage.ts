import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage{
  readonly anyElement: Locator;

  constructor(page: Page) {
    super(page);
    this.anyElement = page.locator('//*').first();
  }
}
