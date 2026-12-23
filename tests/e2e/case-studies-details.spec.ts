import { expect, test } from "@playwright/test";

const caseTitles = [
  "Automating certificates on toeps.id",
  "Resolving Bank BTN's BaaS integration defects",
  "Building the Twostrap.id checkout",
  "Personalizing mentoring at Dicoding",
];

test("loads the first case study open and keeps the rest in order", async ({
  page,
}) => {
  await page.goto("/");
  const studies = page.getByRole("region", { name: "Case Studies" });

  await expect(studies.getByRole("heading", { level: 3 })).toHaveText(
    caseTitles,
  );
  await expect(studies.locator('button[aria-expanded="true"]')).toHaveCount(1);
  const first = studies.getByRole("article", { name: caseTitles[0] });
  await expect(first.getByRole("button")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(
    first.getByText("Generating certificates took manual work."),
  ).toBeVisible();
  await expect(
    first.getByText(
      "I automated certificate generation and made the PDFs available instantly.",
    ),
  ).toBeVisible();
  await expect(first.locator("dd").last()).toHaveText(
    "2+ hours of manual work saved daily.",
  );
});

test("switches the open case study in place with keyboard controls", async ({
  page,
}) => {
  await page.goto("/");
  const url = page.url();
  const studies = page.getByRole("region", { name: "Case Studies" });
  const bank = studies.getByRole("article", { name: caseTitles[1] });
  const mentoring = studies.getByRole("article", { name: caseTitles[3] });
  const mentoringTrigger = mentoring.getByRole("button");

  await expect(bank.locator(".portfolio-disclosure")).toHaveAttribute(
    "inert",
    "",
  );
  await bank.getByRole("button").click();
  await expect(bank.getByText("~300 defects", { exact: true })).toBeVisible();
  await mentoringTrigger.press("Enter");

  await expect(bank.locator(".portfolio-disclosure")).toHaveAttribute(
    "inert",
    "",
  );
  await expect(mentoring.getByText("4.8/5", { exact: true })).toBeVisible();
  await expect(mentoring.getByText(/I mentored 23 students/)).toBeVisible();
  await expect(mentoringTrigger).toBeFocused();
  await expect(studies.locator('button[aria-expanded="true"]')).toHaveCount(1);
  const frame = mentoring.locator("[data-portfolio-frame]");
  await expect(frame).toBeVisible();
  await expect(frame).toHaveCSS("background-color", "rgb(169, 217, 208)");
  await expect(bank.locator("[data-portfolio-frame]")).toBeHidden();
  await expect(studies.getByRole("heading", { level: 3 })).toHaveText(
    caseTitles,
  );
  await expect(page).toHaveURL(url);
  await expect(
    page
      .getByRole("region", { name: "Projects" })
      .locator('button[aria-expanded="true"]'),
  ).toHaveCount(1);

  await mentoringTrigger.press("Space");
  await expect(mentoring.getByText("4.8/5", { exact: true })).toBeVisible();
  await expect(studies.locator('button[aria-expanded="true"]')).toHaveCount(1);
});
