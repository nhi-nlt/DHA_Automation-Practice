import { expect } from "@playwright/test";
import { test } from "../../fixtures/fixtures";

test("TC-006: Verify status codes", async ({ statusCodePage }) => {
  // Step 2: Navigate to https://the-internet.herokuapp.com/status_codes
  await statusCodePage.navigateToStatusCodePage();

  for (const code of ["200", "301", "404", "500"]) {
    // Click on the status code
    await statusCodePage.clickOnStatusCode(code);

    // Verify "<code> status code" page appears
    await expect(statusCodePage.contentText).toContainText(
      `This page returned a ${code} status code.`,
    );

    // Click on "here" to go back
    await statusCodePage.clickHere();
  }
});
