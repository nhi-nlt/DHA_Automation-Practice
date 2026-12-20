import { Page, expect } from "@playwright/test";
export class MultipleOptions {
  constructor(private page: Page) {}

  async navigateToMultipleOptionsPage() {
    //due to the fact that Playwright landed on Cloudflare's "Performing security verification" page, I have copied the HTML for testing multiple options
    //await this.page.goto("https://output.jsbin.com/osebed/2");

    await this.page.setContent(`
    <select id="fruits" multiple>
      <option value="apple">Apple</option>
      <option value="banana">Banana</option>
      <option value="orange">Orange</option>
    </select>
  `);
  }

  async selectMultipleOptions(fruits: string[]) {
    await this.page.locator("#fruits").selectOption(fruits);
  }

  async verifySelectedOptions(fruits: string[]) {
    const selectedOptions = this.page.locator("#fruits option:checked");
    await expect(selectedOptions).toHaveText(fruits);
  }
}
