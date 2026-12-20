import { test } from "../fixtures/fixtures";
test("TC-004: Dropdown - Select single option", async ({ dropdownPage }) => {
  await dropdownPage.navigateToDropdownPage();
  await dropdownPage.selectOption("Option 1");
  await dropdownPage.verifySelectedOption("Option 1");
});
test("TC-005: Dropdown - Select multiple options", async ({
  multipleOptionsPage,
}) => {
  await multipleOptionsPage.navigateToMultipleOptionsPage();
  await multipleOptionsPage.selectMultipleOptions(["apple", "banana"]);
  await multipleOptionsPage.verifySelectedOptions(["Apple", "Banana"]);
});
