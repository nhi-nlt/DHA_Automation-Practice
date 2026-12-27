import { Page, Locator } from "@playwright/test";
export class DragAndDropPage {
  readonly columnA: Locator;
  readonly columnB: Locator;

  constructor(private readonly page: Page) {
    this.columnA = page.locator("#column-a");
    this.columnB = page.locator("#column-b");
  }
  async navigateToDragAndDropPage() {
    await this.page.goto("https://the-internet.herokuapp.com/drag_and_drop");
  }

  async dragColumnAToColumnB() {
    await this.columnA.dragTo(this.columnB);
  }
}
