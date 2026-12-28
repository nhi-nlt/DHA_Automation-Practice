import { expect } from "@playwright/test";
import { test } from "../../fixtures/fixtures";

test("TC-010: Horizontal Slider - Set value to 3.5", async ({
  horizontalSliderPage,
}) => {
  // Step 1: Open browser → Playwright opens it automatically

  // Step 2: Navigate to https://the-internet.herokuapp.com/horizontal_slider
  await horizontalSliderPage.navigateToHorizontalSliderPage();

  // Step 3: Read current slider value from #range
  const startValue = await horizontalSliderPage.getCurrentValue();
  expect(startValue).toBeLessThan(3.5);

  // Step 4: Press ArrowRight repeatedly until value reaches 3.5
  await horizontalSliderPage.moveSliderToValue(3.5);

  // Step 5: Verify slider value equals 3.5
  await expect(horizontalSliderPage.rangeValue).toHaveText("3.5");
  await expect(horizontalSliderPage.slider).toHaveValue("3.5");
});
