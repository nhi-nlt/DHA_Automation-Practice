import { Page, expect } from "@playwright/test";
export class StatusCodePage {
  constructor(private page: Page) {}
  async navigateToStatusCodePage() {
    await this.page.goto("https://the-internet.herokuapp.com/status_codes");
  }
  async clickOnStatusCode(statusCode: string) {
    await this.page
      .getByRole("link", { name: statusCode, exact: true })
      .click();
  }
  async verifyStatusCodePage(statusCode: string) {
    const statusCodeText = this.page.locator("#content p");
    await expect(statusCodeText).toContainText(
      `This page returned a ${statusCode} status code.`,
    );
  }
  async clickHere() {
    await this.page.getByRole("link", { name: "here", exact: true }).click();
  }
}
