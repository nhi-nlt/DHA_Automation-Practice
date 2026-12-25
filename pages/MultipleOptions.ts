import { Page, Locator } from "@playwright/test";

export class MultipleOptions {
  readonly fruitsSelect: Locator;
  readonly selectedOptions: Locator;

  constructor(private page: Page) {
    this.fruitsSelect = page.locator("#fruits");
    this.selectedOptions = page.locator("#fruits option:checked");
  }

  async navigateToMultipleOptionsPage() {
    // Playwright landed on Cloudflare's verification page, so the HTML is set directly
    await this.page.setContent(`
      <select id="fruits" multiple>
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
      </select>
    `);
  }

  async selectMultipleOptions(fruits: string[]) {
    await this.fruitsSelect.selectOption(fruits);
  }
}
