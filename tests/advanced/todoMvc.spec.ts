import { expect } from "@playwright/test";
import { test } from "../../fixtures/fixtures";

test("TC-015: TodoMVC - Add new todos", async ({ todoMvcPage }) => {
  // Step 1: Open browser → Playwright opens it automatically

  // Step 2: Navigate to https://todomvc.com/examples/react/dist/
  await todoMvcPage.navigateToTodoMvcPage();

  // Step 3: Type "Buy milk" in the input and press Enter
  await todoMvcPage.addTodo("Buy milk");

  // Step 4: Type "Buy groceries" in the input and press Enter
  await todoMvcPage.addTodo("Buy groceries");

  // Step 5: Verify the list has exactly 2 items
  await expect(todoMvcPage.todoItems).toHaveCount(2);

  // Step 6: Verify item texts are ["Buy milk", "Buy groceries"] in order
  await expect(todoMvcPage.todoItems).toHaveText(["Buy milk", "Buy groceries"]);
});

test("TC-016: TodoMVC - Mark todo as completed", async ({ todoMvcPage }) => {
  // Step 1: Open browser → Playwright opens it automatically

  // Step 2: Navigate to https://todomvc.com/examples/react/dist/
  await todoMvcPage.navigateToTodoMvcPage();

  // Step 3: Add a todo named "Buy milk"
  await todoMvcPage.addTodo("Buy milk");

  // Step 4: Click the toggle checkbox of the "Buy milk" item
  await todoMvcPage.clickToggle("Buy milk");

  // Step 5: Verify the "Buy milk" toggle is in checked state
  await expect(todoMvcPage.todoToggle("Buy milk")).toBeChecked();

  // Step 6: Verify footer shows "0 items left"
  await expect(todoMvcPage.todoCount).toContainText("0 items left");
});

test("TC-017: TodoMVC - Delete a todo", async ({ todoMvcPage }) => {
  // Step 1: Open browser → Playwright opens it automatically

  // Step 2: Navigate to https://todomvc.com/examples/react/dist/
  await todoMvcPage.navigateToTodoMvcPage();

  // Step 3: Add a todo named "Pay bills"
  await todoMvcPage.addTodo("Pay bills");

  // Step 4: Hover on the "Pay bills" item
  await todoMvcPage.hoverTodo("Pay bills");

  // Step 5: Click the "×" delete button that appears on hover
  await expect(todoMvcPage.deleteButton("Pay bills")).toBeVisible();
  await todoMvcPage.clickDeleteButton("Pay bills");

  // Step 6: Verify "Pay bills" is no longer in the list
  await expect(todoMvcPage.todoItem("Pay bills")).toHaveCount(0);
});

test("TC-018: TodoMVC - Edit/rename a todo", async ({ todoMvcPage }) => {
  // Step 1: Open browser → Playwright opens it automatically
  const todoName = "Walk the dog";
  const newTodoName = "Walk the dog (30 min)";
  // Step 2: Navigate to https://todomvc.com/examples/react/dist/
  await todoMvcPage.navigateToTodoMvcPage();

  // Step 3: Add a todo named "Walk the dog"
  await todoMvcPage.addTodo(todoName);

  // Step 4: Double-click on the "Walk the dog" label
  await todoMvcPage.doubleClickTodoLabel(todoName);

  // Step 5: Clear the edit input and type "Walk the dog (30 min)"
  await todoMvcPage.enterEditText(newTodoName);

  // Step 6: Press Enter to save
  await todoMvcPage.pressEnterToSave();

  // Step 7: Verify the todo label now displays "Walk the dog (30 min)"
  await expect(todoMvcPage.todoItems).toHaveText([newTodoName]);
});

test("TC-019: TodoMVC - Clear completed todos", async ({ todoMvcPage }) => {
  // Step 1: Open browser → Playwright opens it automatically

  // Step 2: Navigate to https://todomvc.com/examples/react/dist/
  await todoMvcPage.navigateToTodoMvcPage();

  // Step 3: Add 3 todos: "Task A", "Task B", "Task C"
  await todoMvcPage.addTodo("Task A");
  await todoMvcPage.addTodo("Task B");
  await todoMvcPage.addTodo("Task C");

  // Step 4: Mark "Task B" as completed
  await todoMvcPage.clickToggle("Task B");

  // Step 5: Mark "Task C" as completed
  await todoMvcPage.clickToggle("Task C");

  // Step 6: Click "Clear completed" button
  await todoMvcPage.clickClearCompleted();

  // Step 7: Verify only "Task A" remains in the list
  await expect(todoMvcPage.todoItems).toHaveText(["Task A"]);

  // Step 8: Verify footer shows "1 item left"
  await expect(todoMvcPage.todoCount).toContainText("1 item left");
});

test("TC-020: TodoMVC - Filter All/Active/Completed", async ({
  todoMvcPage,
}) => {
  // Step 1: Open browser → Playwright opens it automatically

  // Step 2: Navigate to https://todomvc.com/examples/react/dist/
  await todoMvcPage.navigateToTodoMvcPage();

  // Step 3: Add 2 todos: "Alpha", "Beta"
  await todoMvcPage.addTodo("Alpha");
  await todoMvcPage.addTodo("Beta");

  // Step 4: Mark "Beta" as completed
  await todoMvcPage.clickToggle("Beta");

  // Step 5: Click "Active" filter and verify only "Alpha" is visible
  await todoMvcPage.clickFilter("Active");
  await expect(todoMvcPage.todoItems).toHaveText(["Alpha"]);

  // Step 6: Click "Completed" filter and verify only "Beta" is visible
  await todoMvcPage.clickFilter("Completed");
  await expect(todoMvcPage.todoItems).toHaveText(["Beta"]);

  // Step 7: Click "All" filter and verify both "Alpha" and "Beta" are visible
  await todoMvcPage.clickFilter("All");
  await expect(todoMvcPage.todoItems).toHaveText(["Alpha", "Beta"]);
});
