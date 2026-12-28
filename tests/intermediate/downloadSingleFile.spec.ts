import { expect } from "@playwright/test";
import { test } from "../../fixtures/fixtures";
import fs from "fs";
import path from "path";

test("TC-012: Download a single file", async ({ downloadPage }) => {
  //Change other file due to the mentioned file is not available on the website anymore
  const fileName = "selenium-snapshot.png";
  const expectedPath = path.join("download", fileName);

  // Remove any copy from a previous run, so the test can't pass on an old file
  fs.rmSync(expectedPath, { force: true });

  // Step 1: Open browser → Playwright opens it automatically

  // Step 2: Navigate to https://the-internet.herokuapp.com/download
  await downloadPage.navigateToDownloadPage();

  // Step 3: Click on link "selenium-snapshot.png"
  const download = await downloadPage.clickFileLink(fileName);

  // Step 4: Save downloaded file to download/selenium-snapshot.png
  const savedPath = await downloadPage.saveDownload(download, "download");

  // Step 5: Verify file exists on local disk
  expect(savedPath).toBe(expectedPath);
  expect(fs.existsSync(savedPath)).toBeTruthy();
});
