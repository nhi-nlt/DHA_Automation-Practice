import { expect } from "@playwright/test";
import { test } from "../../fixtures/fixtures";

test("TC-004: Dropdown - Select single option", async ({ dropdownPage }) => {
  // Step 1: Navigate to dropdown page
  await dropdownPage.navigateToDropdownPage();

  // Step 2: Select option 1
  await dropdownPage.selectOption("Option 1");

  // Step 3: Verify "Option 1" is selected
  await expect(dropdownPage.selectedOption).toHaveText("Option 1");
});

test("TC-005: Dropdown - Select multiple options", async ({
  multipleOptionsPage,
}) => {
  // Step 1: Navigate to multiple options page
  await multipleOptionsPage.navigateToMultipleOptionsPage();

  // Step 2: Select multiple options
  await multipleOptionsPage.selectMultipleOptions(["apple", "banana"]);

  // Step 3: Verify selected options
  await expect(multipleOptionsPage.selectedOptions).toHaveText([
    "Apple",
    "Banana",
  ]);
});
