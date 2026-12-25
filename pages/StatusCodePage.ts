import { Page, Locator } from "@playwright/test";

export class StatusCodePage {
  readonly contentText: Locator;
  readonly hereLink: Locator;

  constructor(private page: Page) {
    this.contentText = page.locator("#content p");
    this.hereLink = page.getByRole("link", { name: "here", exact: true });
  }

  async navigateToStatusCodePage() {
    await this.page.goto("https://the-internet.herokuapp.com/status_codes");
  }

  // Dynamic locator: depends on a parameter, so it can't live in the constructor
  statusCodeLink(statusCode: string): Locator {
    return this.page.getByRole("link", { name: statusCode, exact: true });
  }

  async clickOnStatusCode(statusCode: string) {
    await this.statusCodeLink(statusCode).click();
  }

  async clickHere() {
    await this.hereLink.click();
  }
}
