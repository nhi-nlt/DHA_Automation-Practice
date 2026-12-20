import { test } from "../fixtures/fixtures";
test("TC-006: Status Code - Verify status code functionality", async ({
  statusCodePage,
}) => {
  await statusCodePage.navigateToStatusCodePage();

  await statusCodePage.clickOnStatusCode("200");
  await statusCodePage.verifyStatusCodePage("200");
  await statusCodePage.clickHere();

  await statusCodePage.clickOnStatusCode("301");
  await statusCodePage.verifyStatusCodePage("301");
  await statusCodePage.clickHere();

  await statusCodePage.clickOnStatusCode("404");
  await statusCodePage.verifyStatusCodePage("404");
  await statusCodePage.clickHere();

  await statusCodePage.clickOnStatusCode("500");
  await statusCodePage.verifyStatusCodePage("500");
  await statusCodePage.clickHere();
});
