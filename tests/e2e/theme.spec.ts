import { expect, test, type Page } from "@playwright/test";

/** The homepage masthead collapses its links into a menu below 620px. */
async function revealSiteNav(page: Page) {
  const summary = page.locator("nav[aria-label='Main'] summary");
  if (await summary.isVisible()) {
    await summary.click();
  }
}

async function chooseTheme(page: Page, name: "Dark" | "Light" | "System") {
  await page.getByRole("button", { name: "Toggle theme" }).click();
  await page.getByRole("menuitem", { name, exact: true }).click();
}

test("keeps an explicit theme across navigation and reload", async ({
  page,
}) => {
  await page.goto("/");
  const root = page.locator("html");

  await chooseTheme(page, "Dark");
  await expect(root).toContainClass("dark");

  await revealSiteNav(page);
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Blog" })
    .click();
  await expect(page).toHaveURL("/blogs");
  await expect(root).toContainClass("dark");
  await page.reload();
  await expect(root).toContainClass("dark");

  await chooseTheme(page, "Light");
  await expect(root).toContainClass("light");
  await page.reload();
  await expect(root).toContainClass("light");
});

test("uses the browser color preference in System mode", async ({ page }) => {
  await page.goto("/");
  const root = page.locator("html");

  await chooseTheme(page, "Light");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(root).toContainClass("light");

  await chooseTheme(page, "System");
  await expect(root).toContainClass("dark");

  await page.emulateMedia({ colorScheme: "light" });
  await expect(root).toContainClass("light");
});
