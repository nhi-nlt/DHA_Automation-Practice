import { test } from "../fixtures/fixtures";
test("TC-001: Verify login functionality", async ({ loginPage }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.enterUsername("tomsmith");
  await loginPage.enterPassword("SuperSecretPassword!");
  await loginPage.clickLoginButton();
  await loginPage.verifyLoginSuccess();
});
test("TC-002: Verify login fail with invalid credentials", async ({
  loginPage,
}) => {
  await loginPage.navigateToLoginPage();
  await loginPage.enterUsername("tomsm");
  await loginPage.enterPassword("SuperSecretPassword!");
  await loginPage.clickLoginButton();
  await loginPage.verifyLoginFailure("Your username is invalid!");
});
