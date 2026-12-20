import { Page, expect } from "@playwright/test";
export class DropdownPage {
  constructor(private page: Page) {}

  async navigateToDropdownPage() {
    await this.page.goto("https://the-internet.herokuapp.com/dropdown");
  }

  async selectOption(option: string) {
    await this.page.locator("#dropdown").selectOption(option);
  }

  async verifySelectedOption(expectedValue: string) {
    const selectedOption = this.page.locator("#dropdown option:checked");
    await expect(selectedOption).toHaveText(expectedValue);
  }
}
