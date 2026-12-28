import { expect } from "@playwright/test";
import { test } from "../../fixtures/fixtures";

test("TC-014: Broken Images", async ({ brokenImagesPage }) => {
  //test.fail(true, "Known bug: asdf.jpg and hjkl.jpg return 404");

  // Step 1: Open browser → Playwright opens it automatically

  // Step 2: Navigate to https://the-internet.herokuapp.com/broken_images
  await brokenImagesPage.navigateToBrokenImagePage();

  // Step 3: Get all <img> elements on the page
  // Step 4: For each image, read its src attribute
  const sources = await brokenImagesPage.getBrokenImageSources();
  expect(sources.length).toBeGreaterThan(0);

  for (const src of sources) {
    // Step 5: Send HTTP GET request to https://the-internet.herokuapp.com/<src>
    const status = await brokenImagesPage.getStatusCode(src);

    // Step 6: Verify each response returns status code 200
    expect.soft(status, `Image "${src}" is broken`).toBe(200);
  }
});
