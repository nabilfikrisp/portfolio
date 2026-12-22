import { expect, test } from "@playwright/test";

for (const path of ["/missing-page", "/blogs/missing-post"]) {
  test(`returns HTTP 404 for ${path} and links home`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "Page Not Found" }),
    ).toBeVisible();

    await page.getByRole("link", { name: /Back to Home/ }).click();
    await expect(page).toHaveURL("/");
  });
}
