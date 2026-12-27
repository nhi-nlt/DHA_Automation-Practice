import { Page, Locator } from "@playwright/test";

export class ContextMenuPage {
  readonly hotSpot: Locator;

  constructor(private page: Page) {
    this.hotSpot = page.locator("#hot-spot");
  }

  async navigateToContextMenuPage() {
    await this.page.goto("https://the-internet.herokuapp.com/context_menu");
  }

  // Right-clicks the hot spot, reads the alert text, dismisses the alert,
  // and returns the text so the test can check it
  async rightClickHotSpotAndDismissAlert(): Promise<string> {
    let alertMessage = "";
    this.page.once("dialog", async (dialog) => {
      alertMessage = dialog.message();
      await dialog.dismiss();
    });
    await this.hotSpot.click({ button: "right" });
    return alertMessage;
  }
}
