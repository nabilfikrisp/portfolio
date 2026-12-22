import { expect, test } from "@playwright/test";

test("shows the portfolio and its sections", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");

  await expect(
    main.getByRole("heading", {
      level: 1,
      name: "Full Stack Engineer",
    }),
  ).toBeVisible();

  for (const name of [
    "Experience",
    "Case Studies",
    "About Me",
    "Skills",
    "Projects",
    "Credentials",
  ]) {
    await expect(
      main.getByRole("heading", { name, exact: true }),
    ).toBeVisible();
  }

  await expect(page.getByRole("contentinfo")).toBeVisible();
});

test("switches between Work and Education by pointer and keyboard", async ({
  page,
}) => {
  await page.goto("/");
  const workTab = page.getByRole("tab", { name: "Work" });
  const educationTab = page.getByRole("tab", { name: "Education" });

  await expect(workTab).toHaveAttribute("aria-selected", "true");
  const workPanel = page.getByRole("tabpanel", { name: "Work" });
  await expect(
    workPanel.getByRole("heading", { name: "Datacakra", exact: true }),
  ).toBeVisible();
  await expect(
    workPanel.getByRole("heading", {
      name: "Full Stack Engineer",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    workPanel.getByRole("heading", { name: "Frontend Engineer", exact: true }),
  ).toBeVisible();

  await educationTab.click();
  await expect(educationTab).toHaveAttribute("aria-selected", "true");
  await expect(
    page.getByRole("tabpanel", { name: "Education" }).getByRole("heading", {
      name: "Bachelor of Computer Science",
      exact: true,
    }),
  ).toBeVisible();

  await educationTab.press("ArrowLeft");
  await expect(workTab).toBeFocused();
  await expect(workTab).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel", { name: "Work" })).toBeVisible();
});
