import { Page, Locator } from "@playwright/test";

export class TodoMvcPage {
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly todoCount: Locator;
  readonly editInput: Locator;
  readonly clearCompletedButton: Locator;

  constructor(private page: Page) {
    this.newTodoInput = page.getByTestId("text-input");
    this.todoItems = page.getByTestId("todo-item");
    this.todoCount = page.locator(".todo-count");
    // Not getByTestId: the edit input and the new todo input share "text-input"
    this.editInput = page.getByLabel("Edit todo");
    this.clearCompletedButton = page.getByRole("button", {
      name: "Clear completed",
    });
  }

  async navigateToTodoMvcPage() {
    await this.page.goto("https://todomvc.com/examples/react/dist/");
  }

  // Dynamic locators: depend on the todo name
  todoItem(name: string) {
    return this.todoItems.filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  todoToggle(name: string) {
    // Chaining locators: finds the right checkbox when there are many todos
    return this.todoItem(name).getByTestId("todo-item-toggle");
    // Single locator: only works when there is 1 todo
    // return this.page.getByTestId("todo-item-toggle");
  }

  deleteButton(name: string) {
    return this.todoItem(name).getByTestId("todo-item-button");
  }

  todoLabel(name: string) {
    return this.todoItem(name).getByTestId("todo-item-label");
  }

  filterLink(name: string) {
    return this.page.getByRole("link", { name, exact: true });
  }

  async addTodo(name: string) {
    await this.newTodoInput.fill(name);
    await this.newTodoInput.press("Enter");
  }

  async clickToggle(name: string) {
    await this.todoToggle(name).click();
  }

  async hoverTodo(name: string) {
    await this.todoItem(name).hover();
  }

  async clickDeleteButton(name: string) {
    await this.deleteButton(name).click();
  }

  async doubleClickTodoLabel(name: string) {
    await this.todoLabel(name).dblclick();
  }

  // fill() clears the old text before typing the new one
  async enterEditText(newName: string) {
    await this.editInput.fill(newName);
  }

  async pressEnterToSave() {
    await this.editInput.press("Enter");
  }

  async clickClearCompleted() {
    await this.clearCompletedButton.click();
  }

  // filterName: "All", "Active" or "Completed"
  async clickFilter(filterName: string) {
    await this.filterLink(filterName).click();
  }
}
