import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { CheckboxesPage } from "../pages/Checkboxes";
type Fixtures = {
  loginPage: LoginPage;
  checkboxesPage: CheckboxesPage;
};
export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  checkboxesPage: async ({ page }, use) => {
    const checkboxesPage = new CheckboxesPage(page);
    await use(checkboxesPage);
  },
});

export { expect } from "@playwright/test";
