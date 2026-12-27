import { Page, Download } from "@playwright/test";
import * as path from "path";

export class DownloadPage {
  constructor(private page: Page) {}

  async navigateToDownloadPage() {
    await this.page.goto("https://the-internet.herokuapp.com/download");
  }

  // Dynamic locator: depends on the file name
  fileLink(fileName: string) {
    return this.page.getByRole("link", { name: fileName, exact: true });
  }

  async clickFileLink(fileName: string): Promise<Download> {
    const downloadPromise = this.page.waitForEvent("download");
    await this.fileLink(fileName).click();
    return downloadPromise;
  }

  async saveDownload(download: Download, folder: string): Promise<string> {
    const savePath = path.join(folder, download.suggestedFilename());
    await download.saveAs(savePath);
    return savePath;
  }
}
