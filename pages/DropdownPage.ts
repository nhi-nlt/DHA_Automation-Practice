import { Page, Locator } from "@playwright/test";

export class DropdownPage {
  readonly dropdown: Locator;
  readonly selectedOption: Locator;

  constructor(private page: Page) {
    this.dropdown = page.locator("#dropdown");
    this.selectedOption = page.locator("#dropdown option:checked");
  }

  async navigateToDropdownPage() {
    await this.page.goto("https://the-internet.herokuapp.com/dropdown");
  }

  async selectOption(option: string) {
    await this.dropdown.selectOption(option);
  }
}
