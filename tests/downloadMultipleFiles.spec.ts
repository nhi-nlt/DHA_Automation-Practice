import { expect } from "@playwright/test";
import { test } from "../fixtures/fixtures";
import * as fs from "fs";
import * as path from "path";

test("TC-013: Download multiple files", async ({ downloadPage }) => {
  const fileNames = ["hola.txt", "test_upload.txt"];

  // Step 1: Open browser → Playwright opens it automatically

  // Step 2: Navigate to https://the-internet.herokuapp.com/download
  await downloadPage.navigateToDownloadPage();

  // Step 3: For each filename in ["hola.txt", "test_upload.txt"]
  for (const fileName of fileNames) {
    await test.step(`Download ${fileName}`, async () => {
      const startTime = Date.now();

      // Step 3.1: Click on the link with that filename
      const download = await downloadPage.clickFileLink(fileName);

      // Step 3.2: Save downloaded file to download/<filename>
      const savedPath = await downloadPage.saveDownload(download, "download");

      // Step 3.3: Verify file exists on local disk
      expect(savedPath).toBe(path.join("download", fileName));
      expect(fs.existsSync(savedPath)).toBeTruthy();
      // and that it was written by this run, not left over from an earlier one
      expect(fs.statSync(savedPath).mtimeMs).toBeGreaterThanOrEqual(
        startTime - 1000,
      );
    });
  }
});
