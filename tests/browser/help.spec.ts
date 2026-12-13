import { test, expect } from "@playwright/test";

test("first-visit guide can be completed, remembered, reopened and skipped", async ({ page }) => {
  await page.goto("/");
  const guide = page.locator("#help-tour");
  await expect(guide).toBeVisible();
  await expect(page.locator("#help-back")).toBeDisabled();
  for (let i = 1; i <= 6; i++) {
    await expect(page.locator("#help-step")).toHaveText(`Step ${i} of 6`);
    await page.locator("#help-next").click();
  }
  await expect(guide).toBeHidden();
  await page.reload();
  await expect(guide).toBeHidden();
  await page.getByRole("button", { name: "Help", exact: true }).click();
  await page.locator("#help-next").click();
  await page.locator("#help-back").click();
  await expect(page.locator("#help-step")).toHaveText("Step 1 of 6");
  await page.locator("#help-skip").click();
  await expect(page.locator("#help-toggle")).toBeFocused();
  await page.reload();
  await expect(guide).toBeHidden();
});

test("guide and default indicators work on mobile and in both building views", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await page.locator("#help-skip").click();
  await page.getByRole("button", { name: "Edit layout first", exact: true }).click();
  await expect(page.locator("#paths")).toBeChecked();
  await expect(page.locator(".legend")).toContainText("green = low");
  await expect(page.locator("#evacuation-progress")).toBeVisible();
  await page.getByRole("button", { name: "3D view", exact: true }).click();
  await expect(page.locator("#world3d canvas")).toBeVisible();
  await expect(page.locator("#evacuation-progress")).toBeVisible();
  await page.getByRole("button", { name: "Help", exact: true }).click();
  await expect(page.locator("#status")).toHaveText("Ready");
  await page.locator("#help-next").focus();
  await page.keyboard.press("Escape");
  await expect(page.locator("#help-tour")).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});

test("disabled browser storage does not prevent help or setup", async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new Error("Storage disabled"); };
    Storage.prototype.setItem = () => { throw new Error("Storage disabled"); };
  });
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto("/");
  await page.locator("#help-skip").click();
  await page.getByRole("button", { name: "Help", exact: true }).click();
  await expect(page.locator("#help-tour")).toBeVisible();
  await expect(page.locator("#setup-launch")).toBeEnabled();
  expect(errors).toEqual([]);
});
