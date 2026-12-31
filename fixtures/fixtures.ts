import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { CheckboxesPage } from "../pages/Checkboxes";
import { DropdownPage } from "../pages/DropdownPage";
import { MultipleOptions } from "../pages/MultipleOptions";
import { StatusCodePage } from "../pages/StatusCodePage";
import { UploadPage } from "../pages/UploadPage";
import { WebTablePage } from "../pages/WebTablePage";
import { DragAndDropPage } from "../pages/DragAndDropPage";
import { HorizontalSliderPage } from "../pages/HorizontalSliderPage";
import { ContextMenuPage } from "../pages/ContextMenuPage";
import { DownloadPage } from "../pages/DownloadPage";
import { BrokenImagePage } from "../pages/BrokenImagesPage";
import { TodoMvcPage } from "../pages/TodoMvcPage";
type Fixtures = {
  loginPage: LoginPage;
  checkboxesPage: CheckboxesPage;
  dropdownPage: DropdownPage;
  multipleOptionsPage: MultipleOptions;
  statusCodePage: StatusCodePage;
  uploadPage: UploadPage;
  webTablePage: WebTablePage;
  dragAndDropPage: DragAndDropPage;
  horizontalSliderPage: HorizontalSliderPage;
  contextMenuPage: ContextMenuPage;
  downloadPage: DownloadPage;
  brokenImagesPage: BrokenImagePage;
  todoMvcPage: TodoMvcPage;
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
  dropdownPage: async ({ page }, use) => {
    const dropdownPage = new DropdownPage(page);
    await use(dropdownPage);
  },
  multipleOptionsPage: async ({ page }, use) => {
    const multipleOptionsPage = new MultipleOptions(page);
    await use(multipleOptionsPage);
  },
  statusCodePage: async ({ page }, use) => {
    const statusCodePage = new StatusCodePage(page);
    await use(statusCodePage);
  },
  uploadPage: async ({ page }, use) => {
    const uploadPage = new UploadPage(page);
    await use(uploadPage);
  },
  webTablePage: async ({ page }, use) => {
    const webTable = new WebTablePage(page);
    await use(webTable);
  },
  dragAndDropPage: async ({ page }, use) => {
    const dragAndDropPage = new DragAndDropPage(page);
    await use(dragAndDropPage);
  },
  horizontalSliderPage: async ({ page }, use) => {
    const horizontalSliderPage = new HorizontalSliderPage(page);
    await use(horizontalSliderPage);
  },
  contextMenuPage: async ({ page }, use) => {
    const contextMenuPage = new ContextMenuPage(page);
    await use(contextMenuPage);
  },
  downloadPage: async ({ page }, use) => {
    const downloadPage = new DownloadPage(page);
    await use(downloadPage);
  },
  brokenImagesPage: async ({ page }, use) => {
    const brokenImagesPage = new BrokenImagePage(page);
    await use(brokenImagesPage);
  },
  todoMvcPage: async ({ page }, use) => {
    const todoMvcPage = new TodoMvcPage(page);
    await use(todoMvcPage);
  },
});

export { expect } from "@playwright/test";
