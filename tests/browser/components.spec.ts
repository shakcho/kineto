import { expect, test } from "@playwright/test";

test("Combobox searches by keyword and selects with the keyboard", async ({ page }) => {
  await page.goto("/docs/combobox");
  const trigger = page.getByRole("button", { name: "Framework", exact: true });
  await trigger.press("Enter");

  const search = page.getByRole("combobox", { name: "Search options…" });
  await expect(search).toBeFocused();
  await search.fill("jsx");
  await expect(page.getByRole("option")).toHaveText(["React"]);
  await search.press("Enter");

  await expect(trigger).toHaveText("React");
  await expect(search).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("MultiCombobox toggles options and stays open", async ({ page }) => {
  await page.goto("/docs/combobox");
  const trigger = page.getByRole("button", { name: "Integrations", exact: true });
  await trigger.click();

  const search = page.getByRole("combobox", { name: "Search options…" });
  await expect(page.getByRole("option", { name: "Solid" })).toBeDisabled();
  await search.fill("Vue");
  await expect(page.getByRole("option")).toHaveText(["Vue"]);
  await search.press("Enter");
  await expect(page.getByRole("option", { name: "Vue" })).toHaveAttribute("aria-checked", "true");

  await search.fill("React");
  await expect(page.getByRole("option")).toHaveText(["React"]);
  await search.press("Enter");
  await expect(page.getByRole("option", { name: "React" })).toHaveAttribute(
    "aria-checked",
    "false",
  );
  await search.press("Escape");
  await expect(search).toBeHidden();
  await expect(trigger).toHaveText("Vue");
});

test("AlertDialog focuses Cancel and requires confirmation", async ({ page }) => {
  await page.goto("/docs/alert-dialog");
  const trigger = page.getByRole("button", { name: "Archive project" });
  await trigger.click();

  const dialog = page.getByRole("alertdialog", { name: "Archive this project?" });
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page.getByText("Project archived.")).toHaveCount(0);

  await trigger.click();
  await dialog.getByRole("button", { name: "Archive", exact: true }).click();
  await expect(page.getByText("Project archived.")).toBeVisible();
  await expect(dialog).toBeHidden();
});

test("Sheet accepts input and returns focus after Escape", async ({ page }) => {
  await page.goto("/docs/sheet");
  const trigger = page.getByRole("button", { name: "Edit project" });
  await trigger.click();

  const sheet = page.getByRole("dialog", { name: "Project settings" });
  const name = sheet.getByRole("textbox", { name: "Name", exact: true });
  await expect(name).toHaveValue("Website redesign");
  await name.fill("New project name");
  await expect(name).toHaveValue("New project name");
  await name.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("Form focuses the invalid field and accepts corrected values", async ({ page }) => {
  await page.goto("/docs/form");
  const username = page.getByRole("textbox", { name: "Username" });
  const email = page.getByRole("textbox", { name: "Email" });
  const submit = page.getByRole("button", { name: "Save", exact: true });

  await username.fill("a");
  await email.fill("invalid");
  await submit.click();
  await expect(username).toBeFocused();
  await expect(username).toHaveAttribute("aria-invalid", "true");
  await expect(email).toHaveAccessibleDescription("Enter a valid email.");

  await username.fill("Taylor");
  await email.fill("taylor@example.test");
  await submit.click();
  await expect(page.getByRole("status")).toHaveText("Form validated.");
  await expect(email).toHaveAttribute("aria-invalid", "false");
});

test("Table search and toolbar lead to an archive confirmation", async ({ page }) => {
  await page.goto("/docs/table");
  const search = page.getByRole("searchbox", { name: "Search projects" });
  await search.fill("bill");
  const table = page.getByRole("table", { name: "Workspace projects" });
  await expect(table.getByRole("row")).toHaveCount(2);

  const clear = page.getByRole("button", { name: "Clear search" });
  await clear.focus();
  await clear.press("ArrowRight");
  const sort = page.getByRole("radio", { name: "Sort by name" });
  await expect(sort).toBeFocused();
  await sort.press("Space");
  await expect(table.getByRole("columnheader", { name: "Name" })).toHaveAttribute(
    "aria-sort",
    "ascending",
  );

  const open = table.getByRole("button", { name: "Open Billing migration" });
  await open.click();
  const sheet = page.getByRole("dialog", { name: "Billing migration" });
  await sheet.getByRole("button", { name: "Archive project" }).click();
  const confirmation = page.getByRole("alertdialog", { name: "Archive Billing migration?" });
  await confirmation.getByRole("button", { name: "Archive", exact: true }).click();
  await expect(confirmation).toBeHidden();

  const done = sheet.getByRole("button", { name: "Done" });
  await expect(sheet.getByRole("status")).toHaveText("Status: Archived");
  await expect(done).toBeFocused();
  await done.click();
  await expect(sheet).toBeHidden();
  await expect(open).toBeFocused();
  await expect(table.getByRole("row", { name: /Billing migration/ })).toContainText("Archived");
});
