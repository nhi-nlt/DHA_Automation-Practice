import { expect } from "@playwright/test";
import { test } from "../../fixtures/fixtures";

test("TC-003: Verify checkboxes functionality", async ({ checkboxesPage }) => {
  //Step 1: Navigate to checkboxes page
  await checkboxesPage.navigateToCheckboxesPage();

  //Step 2: Check on checkbox 1
  await checkboxesPage.checkCheckbox(1);

  //Step 3: Verify checkbox 1 is checked
  await expect(checkboxesPage.getCheckbox(1)).toBeChecked();

  //Step 4: Check on checkbox 2
  await checkboxesPage.checkCheckbox(2);

  //Step 5: Verify checkbox 2 is checked
  await expect(checkboxesPage.getCheckbox(2)).toBeChecked();
});
