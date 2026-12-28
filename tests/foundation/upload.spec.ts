import { expect } from "@playwright/test";
import { test } from "../../fixtures/fixtures";

test("TC-007: Upload - Verify file upload functionality", async ({
  uploadPage,
}) => {
  // Step 1: Navigate to https://the-internet.herokuapp.com/upload
  await uploadPage.navigateToUploadPage();

  // Step 2: Attach the file download/bb.txt to the file input
  await uploadPage.attachFile("download/bb.txt");

  // Step 3: Click on Upload button
  await uploadPage.clickUploadButton();

  // Step 4: Verify uploaded files list contains "bb.txt"
  await expect(uploadPage.uploadedFiles).toContainText("bb.txt");
});
