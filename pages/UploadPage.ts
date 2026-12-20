import { Page, expect } from "@playwright/test";

export class UploadPage {
  constructor(private page: Page) {}
  async navigateToUploadPage() {
    await this.page.goto("https://the-internet.herokuapp.com/upload");
  }
  async attachFile(filePath: string) {
    await this.page.locator("#file-upload").setInputFiles(filePath);
  }
  async clickUploadButton() {
    await this.page.locator("#file-submit").click();
  }
  async verifyUploadedFile(fileName: string) {
    await expect(this.page.locator("#uploaded-files")).toContainText(fileName);
  }
}
