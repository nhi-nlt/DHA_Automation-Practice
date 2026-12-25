import { Page, Locator } from "@playwright/test";
export type TableRow = {
  lastName: string;
  firstName: string;
  due: number;
};
export class WebTablePage {
  readonly table1: Locator;
  readonly rows: Locator;

  constructor(private page: Page) {
    this.table1 = page.locator("#table1");
    this.rows = this.table1.locator("tbody tr");
  }

  async navigateToWebTablePage() {
    await this.page.goto("https://the-internet.herokuapp.com/tables");
  }
  // Columns in #table1: Last Name | First Name | Email | Due | Web Site | Action
  async getAllRows(): Promise<TableRow[]> {
    const result: TableRow[] = [];
    const count = await this.rows.count();
    for (let i = 0; i < count; i++) {
      const cells = this.rows.nth(i).locator("td");
      const lastName = (await cells.nth(0).innerText()).trim();
      const firstName = (await cells.nth(1).innerText()).trim();
      const dueText = (await cells.nth(3).innerText()).trim(); // e.g. "$100.00"
      result.push({
        firstName,
        lastName,
        due: parseFloat(dueText.replace("$", "")),
      });
    }
    return result;
  }
  // Dynamic locator: the row whose Last Name cell matches
  rowByLastName(lastName: string): Locator {
    return this.rows.filter({
      has: this.page.locator("td:nth-child(1)", { hasText: lastName }),
    });
  }
}
