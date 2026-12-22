import { expect, test } from "@playwright/test";

test("serves the resume PDF linked from the homepage", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const resume = page.getByRole("link", { name: "Resume" });
  const href = await resume.getAttribute("href");
  if (!href?.startsWith("/assets/")) {
    throw new Error("The resume needs a local asset URL.");
  }

  const response = await request.get(href, { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^application\/pdf/);
  expect((await response.body()).byteLength).toBeGreaterThan(0);
});
