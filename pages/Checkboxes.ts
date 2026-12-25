import { Page, Locator } from "@playwright/test";

export class CheckboxesPage {
  readonly page: Page;
  readonly checkboxes: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkboxes = page.getByRole("checkbox");
  }

  async navigateToCheckboxesPage() {
    await this.page.goto("https://the-internet.herokuapp.com/checkboxes");
  }

  getCheckbox(number: number): Locator {
    return this.checkboxes.nth(number - 1);
  }

  async checkCheckbox(number: number) {
    await this.getCheckbox(number).check();
  }
}
