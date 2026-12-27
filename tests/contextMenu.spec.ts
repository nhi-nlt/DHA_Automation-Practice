import { expect } from "@playwright/test";
import { test } from "../fixtures/fixtures";

test("TC-011: Right click - Context menu", async ({ contextMenuPage }) => {
  // Step 1: Open browser → Playwright opens it automatically

  // Step 2: Navigate to https://the-internet.herokuapp.com/context_menu
  await contextMenuPage.navigateToContextMenuPage();

  // Step 3: Right click on #hot-spot
  // Step 5: Dismiss the alert (done inside the dialog handler, see note)
  const alertMessage = await contextMenuPage.rightClickHotSpotAndDismissAlert();

  // Step 4: Verify alert message "You selected a context menu"
  expect(alertMessage).toBe("You selected a context menu");
});
