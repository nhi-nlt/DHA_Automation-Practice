import { Page, Locator } from "@playwright/test";

export class ContextMenuPage {
  readonly hotSpot: Locator;
  alertMessage = "";

  constructor(private page: Page) {
    this.hotSpot = page.locator("#hot-spot");
  }

  async navigateToContextMenuPage() {
    await this.page.goto("https://the-internet.herokuapp.com/context_menu");
  }

  // When the alert appears: save its message, then dismiss it
  handleAlert() {
    this.page.once("dialog", async (dialog) => {
      this.alertMessage = dialog.message();
      await dialog.dismiss();
    });
  }

  async rightClickHotSpot() {
    await this.hotSpot.click({ button: "right" });
  }
}
