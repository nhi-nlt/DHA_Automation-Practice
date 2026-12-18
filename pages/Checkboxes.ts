import { Page, expect } from "@playwright/test";

export class CheckboxesPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToCheckboxesPage() {
    await this.page.goto("https://the-internet.herokuapp.com/checkboxes");
  }

  async checkCheckbox(number: number) {
    const checkbox = this.page.getByRole("checkbox").nth(number - 1);
    await checkbox.check();
  }

  async verifyCheckbox(number: number) {
    const checkbox = this.page.getByRole("checkbox").nth(number - 1);
    await expect(checkbox).toBeChecked();
  }
}
