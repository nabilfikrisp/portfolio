import { expect, test, type Page } from "@playwright/test";

/** The editorial masthead collapses its links into a menu below 620px. */
async function revealSiteNav(page: Page) {
  const summary = page.locator(
    "nav[aria-label='Main'] details:not([open]) > summary",
  );
  if (await summary.isVisible()) {
    await summary.click();
  }
}

const existingPostPaths = [
  "/blogs/clean-architecture",
  "/blogs/syntax-highlight-with-shiki",
  "/blogs/markdown-based-ssg",
  "/blogs/hello-world",
];

test("opens published articles from the blog index", async ({ page }) => {
  await page.goto("/");
  await revealSiteNav(page);
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Blog" })
    .click();
  await expect(page).toHaveURL("/blogs");
  await expect(page.getByRole("heading", { name: "Blog Posts" })).toBeVisible();

  const postLinks = page
    .getByRole("main")
    .getByRole("article")
    .getByRole("link");
  const posts = await postLinks.evaluateAll((links) =>
    links.map((link) => ({
      href: link.getAttribute("href"),
      title: link.textContent?.trim(),
    })),
  );
  expect(posts.map(({ href }) => href)).toEqual(
    expect.arrayContaining(existingPostPaths),
  );

  for (const { href, title } of posts) {
    if (!href?.startsWith("/blogs/") || !title) {
      throw new Error("Every blog entry needs a local article link and title.");
    }

    await postLinks.getByText(title, { exact: true }).click();
    await expect(page).toHaveURL(href);
    await expect(
      page.getByRole("heading", { level: 1, name: title, exact: true }),
    ).toBeVisible();

    const cover = page.getByRole("img", { name: `Cover Image for ${title}` });
    await cover.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        cover.evaluate((image) => (image as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(1);
    await revealSiteNav(page);
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Blog" })
      .click();
    await expect(page).toHaveURL("/blogs");
  }

  await page
    .getByRole("navigation")
    .getByRole("link", { name: "nabilfikrisp" })
    .click();
  await expect(page).toHaveURL("/");
});
