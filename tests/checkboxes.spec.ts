import { test } from "../fixtures/fixtures";
test("TC-003: Verify checkboxes functionality", async ({ checkboxesPage }) => {
  await checkboxesPage.navigateToCheckboxesPage();
  await checkboxesPage.checkCheckbox(1);
  await checkboxesPage.verifyCheckbox(1);
  await checkboxesPage.checkCheckbox(2);
  await checkboxesPage.verifyCheckbox(2);
});
