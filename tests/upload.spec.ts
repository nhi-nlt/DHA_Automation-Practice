import { test } from "../fixtures/fixtures";
test("TC-007: Upload - Verify file upload functionality", async ({
  uploadPage,
}) => {
  await uploadPage.navigateToUploadPage();
  await uploadPage.attachFile("download/bb.txt");
  await uploadPage.clickUploadButton();
  await uploadPage.verifyUploadedFile("bb.txt");
});
