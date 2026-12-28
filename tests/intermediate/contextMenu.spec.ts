import { expect } from "@playwright/test";
import { test } from "../../fixtures/fixtures";

// TC11: Right click - Context menu
test("TC11 - Right click shows context menu alert", async ({
  contextMenuPage,
}) => {
  // Step 1: Open browser (handled by Playwright fixture)

  // Step 2: Navigate to https://the-internet.herokuapp.com/context_menu
  await contextMenuPage.navigateToContextMenuPage();

  // Step 5 is prepared here: the alert will be dismissed as soon as it appears
  contextMenuPage.handleAlert();

  // Step 3: Right click on #hot-spot
  await contextMenuPage.rightClickHotSpot();

  // Step 4: Verify alert message "You selected a context menu"
  expect(contextMenuPage.alertMessage).toBe("You selected a context menu");
});
