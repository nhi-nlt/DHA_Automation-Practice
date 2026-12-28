import { expect } from "@playwright/test";
import { test } from "../../fixtures/fixtures";

test("TC-009: Drag and Drop - Validate drag and drop functionality", async ({
  dragAndDropPage,
}) => {
  // Step 1: Open browser → Playwright opens it automatically
  // Step 2: Navigate to https://the-internet.herokuapp.com/drag_and_drop
  await dragAndDropPage.navigateToDragAndDropPage();

  // Step 3: Drag #column-a onto #column-b
  await dragAndDropPage.dragColumnAToColumnB();

  // Step 4: Verify #column-a now shows text "B"
  await expect(dragAndDropPage.columnA).toHaveText("B");
});
