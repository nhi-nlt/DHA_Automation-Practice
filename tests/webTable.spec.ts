import { expect } from "@playwright/test";
import { test } from "../fixtures/fixtures";

test("TC-008: Web Table - Validate largest due person from a table", async ({
  webTablePage,
}) => {
  // Step 1: Open browser → Playwright opens it automatically

  // Step 2: Navigate to https://the-internet.herokuapp.com/tables
  await webTablePage.navigateToWebTablePage();

  // Step 3: Focus on #table1
  await expect(webTablePage.table1).toBeVisible();

  // Step 4: Extract all rows (firstName, lastName, due amount)
  const rows = await webTablePage.getAllRows();
  expect(rows.length).toBeGreaterThan(0);

  // Step 5: Find the person with the largest due amount
  const largest = rows.reduce((max, row) => (row.due > max.due ? row : max));
  const fullName = `${largest.firstName} ${largest.lastName}`;

  // Step 6: Verify the person's full name matches the value shown on the page
  const row = webTablePage.rowByLastName(largest.lastName);
  await expect(row.locator("td").nth(1)).toHaveText(largest.firstName);
  await expect(row.locator("td").nth(0)).toHaveText(largest.lastName);
  await expect(row.locator("td").nth(3)).toHaveText(
    `$${largest.due.toFixed(2)}`,
  );
  expect(fullName).toBe("Jason Doe");
});
