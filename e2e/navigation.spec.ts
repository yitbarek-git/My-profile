import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("desktop links reach the projects and writing pages", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    await page.getByRole("link", { name: "Projects", exact: true }).click();
    await expect(page).toHaveURL(/#projects$/);

    await page.evaluate(() => window.scrollTo(0, 0));
    const writingLink = page.getByRole("link", {
      name: "Blog & Writing",
      exact: true,
    });
    await expect(writingLink).toBeVisible();
    await writingLink.click();
    await expect(page).toHaveURL(/\/blogs\/$/);
    await expect(
      page.getByRole("heading", { name: "Blog & Writing" }),
    ).toBeVisible();
  });

  test("mobile menu opens and navigates to gear", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: "My Gear" }).click();

    await expect(page).toHaveURL(/\/gear\/$/);
    await expect(page.getByRole("heading", { name: "My Gear" })).toBeVisible();
  });
});
