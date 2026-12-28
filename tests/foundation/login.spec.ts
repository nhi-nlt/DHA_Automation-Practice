import { expect } from "@playwright/test";
import { test } from "../../fixtures/fixtures";

test("TC-001: Verify login functionality", async ({ loginPage }) => {
  // Step 1: Navigate to login page
  await loginPage.navigateToLoginPage();

  // Step 2: Fill in username with tomsmith
  await loginPage.enterUsername("tomsmith");

  // Step 3: Fill in password with SuperSecretPassword!
  await loginPage.enterPassword("SuperSecretPassword!");

  // Step 4: Click on Login button
  await loginPage.clickLoginButton();

  // Step 5: Verify home page appears with message "You logged into a secure area!"
  await expect(loginPage.flashMessage).toContainText(
    "You logged into a secure area!",
  );
});

test("TC-002: Verify login fail with invalid credentials", async ({
  loginPage,
}) => {
  // Step 1: Navigate to login page
  await loginPage.navigateToLoginPage();

  // Step 2: Fill in username with invalid value
  await loginPage.enterUsername("tomsm");

  // Step 3: Fill in password with valid value
  await loginPage.enterPassword("SuperSecretPassword!");

  // Step 4: Click on Login button
  await loginPage.clickLoginButton();

  // Step 5: Verify error flash message appears
  await expect(loginPage.flashMessage).toContainText(
    "Your username is invalid!",
  );
});
