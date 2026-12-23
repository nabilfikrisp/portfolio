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
    "Education",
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

test("moves one background shine with scroll and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  const shine = page.locator(".homepage-curve-shine");
  await expect(shine).toHaveCount(1);
  await expect(shine).toBeVisible();
  const start = await shine.evaluate(
    (element) => element.getBoundingClientRect().y,
  );

  await page.evaluate(() => window.scrollTo({ top: 600, behavior: "instant" }));
  await expect
    .poll(() => shine.evaluate((element) => element.getBoundingClientRect().y))
    .toBeGreaterThan(start);

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect
    .poll(() => shine.evaluate((element) => element.getBoundingClientRect().y))
    .toBeCloseTo(start, 1);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(shine).toBeHidden();
  await expect(page.locator(".homepage-background")).toBeVisible();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(shine).toBeVisible();
});

test("renders an independent Education section after Experience", async ({
  page,
}) => {
  await page.goto("/");
  const experience = page.locator("#experience-section");

  const work = experience.getByRole("heading", {
    level: 3,
    name: "Work",
    exact: true,
  });
  const educationSection = page.locator("#education-section");
  const education = educationSection.getByRole("heading", {
    level: 2,
    name: "Education",
    exact: true,
  });
  await expect(work).toBeVisible();
  await expect(education).toBeVisible();
  await expect(experience.locator("#education-section")).toHaveCount(0);

  // Both sections are present at once; there are no tabs to switch between.
  await expect(page.getByRole("tab")).toHaveCount(0);
  const workBox = await work.boundingBox();
  const educationBox = await education.boundingBox();
  if (!workBox || !educationBox) throw new Error("Missing section headings");
  expect(educationBox.y).toBeGreaterThan(workBox.y);

  await expect(
    experience.getByRole("heading", {
      level: 3,
      name: "Datacakra",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    educationSection.getByRole("heading", {
      level: 3,
      name: "Bachelor of Computer Science",
      exact: true,
    }),
  ).toBeVisible();

  // Datacakra is always open; later entries collapse their bullet lists.
  const disclosures = experience.locator("details");
  await expect(disclosures.first()).toBeVisible();
  await expect(disclosures.first()).not.toHaveAttribute("open");
  for (const details of await disclosures.all()) {
    await expect(details).not.toHaveAttribute("open");
  }
});

test("uses spaced ASCII hyphens in experience and education dates", async ({
  page,
}) => {
  await page.goto("/");
  const experience = page.locator("#experience-section");
  const education = page.locator("#education-section");
  const sections = experience.or(education);
  const text = (await sections.allInnerTexts()).join(" ");

  expect(text).not.toMatch(/[\u2013\u2014]/);
  for (const date of [
    "Oct 2025 - Present",
    "Oct 2026 - Present",
    "Oct 2025 - Oct 2026",
    "Oct 2024 - Feb 2025",
    "Dec 2023 - Aug 2024",
    "2020 - 2024",
    "2017 - 2020",
  ]) {
    await expect(sections.getByText(date, { exact: true })).toBeVisible();
  }
});

test("shows the Datacakra roles and evidence without expanding anything", async ({
  page,
}) => {
  await page.goto("/");
  const datacakra = page.locator("#experience-section article").filter({
    has: page.getByRole("heading", { level: 3, name: "Datacakra" }),
  });

  await expect(datacakra.locator("details")).toHaveCount(0);
  await expect(datacakra.getByText("Contracted to Bank BTN")).toBeVisible();
  await expect(datacakra.getByText("Jakarta, Indonesia")).toBeVisible();

  for (const [title, date] of [
    ["Full Stack Engineer", "Oct 2026 - Present"],
    ["Frontend Engineer", "Oct 2025 - Oct 2026"],
  ] as const) {
    await expect(
      datacakra.getByRole("heading", { level: 4, name: title }),
    ).toBeVisible();
    await expect(datacakra.getByText(date, { exact: true })).toBeVisible();
  }
  await expect(datacakra.getByText("Promoted", { exact: true })).toBeVisible();

  for (const pattern of [
    /Indosat Ooredoo Hutchison \(IOH\)/,
    /around five features/,
    /around 16 Open API endpoints/,
    /Bank Indonesia's SNAP/,
    /around 10 REST endpoints/,
    /AS\/400 core banking gateway/,
    /JT400/,
    /Node\.js to Go/,
    /four teams/,
    /roughly 300 backend and frontend defects/,
    /around 60% of the total/,
    /100\+ screens/,
    /biometric SDKs/,
    /Express\.js adapters/,
    /Stack:/,
  ]) {
    await expect(datacakra.getByText(pattern).first()).toBeVisible();
  }
});

test("keeps non-featured entry text visible and toggles bullets with the keyboard", async ({
  page,
}) => {
  await page.goto("/");
  const url = page.url();
  const octoscript = page
    .locator("#experience-section article")
    .filter({
      has: page.getByRole("heading", { level: 3, name: "Frontend Developer" }),
    })
    .first();

  // Role, company, date, description, location, and stack stay visible.
  await expect(
    octoscript.getByRole("heading", { level: 3, name: "Frontend Developer" }),
  ).toBeVisible();
  await expect(
    octoscript.getByText("Octoscript", { exact: true }),
  ).toBeVisible();
  await expect(octoscript.getByText("Project Based")).toBeVisible();
  await expect(octoscript.getByText("Oct 2024 - Feb 2025")).toBeVisible();
  await expect(
    octoscript.getByText(/Twostrap\.id has processed over 1,000 transactions/),
  ).toBeVisible();
  await expect(octoscript.getByText("Bandung, Indonesia")).toBeVisible();
  await expect(octoscript.getByText(/Stack:/)).toBeVisible();

  // Only the bullet list is collapsed, but it remains in the static HTML.
  const details = octoscript.locator("details");
  const summary = details.locator("summary");
  await expect(details).not.toHaveAttribute("open");
  await expect(summary).toHaveAccessibleName(
    "Details for Frontend Developer at Octoscript: Read more",
  );
  await expect(octoscript.getByText(/Twostrap\.id now serves/)).toBeHidden();
  const listHtml = await details.locator("ul").evaluate((ul) => ul.innerHTML);
  expect(listHtml).toContain("over 1,300 users");
  expect(listHtml).toContain("HttpOnly cookie");
  expect(listHtml).toContain("CSRF protection");
  expect(listHtml).toContain("Collaborated with the backend lead");

  // Expand with the keyboard.
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(details).toHaveAttribute("open", "");
  await expect(summary).toHaveAccessibleName(
    "Details for Frontend Developer at Octoscript: Read less",
  );
  for (const pattern of [
    /now serves over 1,300 users/,
    /hybrid rendering approach/,
    /HttpOnly cookie authentication/,
    /CSRF protection/,
    /Collaborated with the backend lead/,
  ]) {
    await expect(octoscript.getByText(pattern)).toBeVisible();
  }
  // Everything else stays visible while expanded.
  await expect(
    octoscript.getByRole("heading", { level: 3, name: "Frontend Developer" }),
  ).toBeVisible();
  await expect(
    octoscript.getByText(/Twostrap\.id has processed over 1,000 transactions/),
  ).toBeVisible();

  // Collapse again with Space; the bullets hide and the summary returns.
  await page.keyboard.press("Space");
  await expect(details).not.toHaveAttribute("open");
  await expect(
    octoscript.getByText(/now serves over 1,300 users/),
  ).toBeHidden();
  await expect(summary).toHaveAccessibleName(
    "Details for Frontend Developer at Octoscript: Read more",
  );

  // Toggling never navigates.
  expect(page.url()).toBe(url);
});

test("keeps the current Datacakra role findable on narrow viewports", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/");

  const company = page.getByRole("heading", {
    level: 3,
    name: "Datacakra",
    exact: true,
  });
  await company.scrollIntoViewIfNeeded();
  await expect(company).toBeVisible();

  const currentRole = page.getByRole("heading", {
    level: 4,
    name: "Full Stack Engineer",
    exact: true,
  });
  await expect(currentRole).toBeVisible();

  const date = page.getByText("Oct 2025 - Present", { exact: true });
  await expect(date).toBeVisible();
  const dateBox = await date.boundingBox();
  const viewport = page.viewportSize();
  if (!dateBox || !viewport) throw new Error("Missing date or viewport");
  expect(dateBox.x).toBeGreaterThanOrEqual(0);
  expect(dateBox.x + dateBox.width).toBeLessThanOrEqual(viewport.width);
});
