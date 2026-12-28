import { Page, Locator } from "@playwright/test";
export class BrokenImagePage {
  readonly brokenImage: Locator;
  constructor(private page: Page) {
    this.brokenImage = page.locator("img");
  }
  async navigateToBrokenImagePage() {
    await this.page.goto("https://the-internet.herokuapp.com/broken_images");
  }
  async getBrokenImageSources(): Promise<string[]> {
    const sources: string[] = [];
    const count = await this.brokenImage.count();
    for (let i = 0; i < count; i++) {
      const src = await this.brokenImage.nth(i).getAttribute("src");
      if (src) {
        sources.push(src);
      }
    }
    return sources;
  }
  // Send a GET request to the image URL and return the status code
  async getStatusCode(src: string): Promise<number> {
    const url = new URL(src, "https://the-internet.herokuapp.com/").toString();
    const response = await this.page.request.get(url);
    return response.status();
  }
}
