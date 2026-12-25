import { Page, Locator } from "@playwright/test";

export class UploadPage {
  readonly fileInput: Locator;
  readonly uploadButton: Locator;
  readonly uploadedFiles: Locator;

  constructor(private page: Page) {
    this.fileInput = page.locator("#file-upload");
    this.uploadButton = page.locator("#file-submit");
    this.uploadedFiles = page.locator("#uploaded-files");
  }

  async navigateToUploadPage() {
    await this.page.goto("https://the-internet.herokuapp.com/upload");
  }

  async attachFile(filePath: string) {
    await this.fileInput.setInputFiles(filePath);
  }

  async clickUploadButton() {
    await this.uploadButton.click();
  }
}
