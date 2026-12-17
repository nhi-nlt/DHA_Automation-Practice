import { Page, expect } from "@playwright/test";
export class LoginPage {
  constructor(private page: Page) {}
  async navigateToLoginPage() {
    await this.page.goto("https://the-internet.herokuapp.com/login");
  }
  async enterUsername(username: string) {
    await this.page.fill("#username", username);
  }
  async enterPassword(password: string) {
    await this.page.fill("#password", password);
  }
  async clickLoginButton() {
    await this.page.click('button[type="submit"]');
  }
  async verifyLoginSuccess() {
    expect(this.page.locator("#flash")).toContainText(
      "You logged into a secure area!",
    );
  }
  async verifyLoginFailure(message: string) {
    await expect(this.page.locator("#flash")).toContainText(message);
  }
}
