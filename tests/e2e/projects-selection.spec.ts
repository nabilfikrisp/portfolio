import { expect, test, type Page } from "@playwright/test";

const FEATURED = "#project-featured";

function featuredHeading(page: Page) {
  return page.locator(`${FEATURED} h3`);
}

interface ViewTransitionProbe {
  count?: number;
}

declare global {
  interface Window {
    viewTransitionProbe?: ViewTransitionProbe;
  }
}

test("animates the swap through the View Transition API when motion is allowed", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    window.viewTransitionProbe = { count: 0 };
    const start = document.startViewTransition?.bind(document);
    if (!start) return;
    document.startViewTransition = ((options) => {
      const probe = window.viewTransitionProbe;
      if (probe) probe.count = (probe.count ?? 0) + 1;
      return start(options);
    }) as typeof document.startViewTransition;
  });

  await page.goto("/");
  await page
    .locator('[data-project-row="twostrap"]')
    .getByRole("button", { name: "Project details for Twostrap.id" })
    .click();

  await expect(featuredHeading(page)).toHaveText("Twostrap.id");
  await expect
    .poll(() =>
      page.evaluate(() => window.viewTransitionProbe?.count ?? 0),
    )
    .toBeGreaterThan(0);
});

test("still swaps the featured project when the browser has no View Transitions", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    Object.defineProperty(Document.prototype, "startViewTransition", {
      value: undefined,
      configurable: true,
    });
  });

  await page.goto("/");
  const url = page.url();
  await page
    .locator('[data-project-row="yoga-gnn"]')
    .getByRole("button", { name: "Project details for Yoga GNN" })
    .click();

  await expect(featuredHeading(page)).toHaveText("Yoga GNN");
  await expect(
    page.locator('[data-project-row="toeps"]'),
  ).toHaveCount(1);
  expect(page.url()).toBe(url);
});

test("starts with toeps.id featured and keeps every project and link in the page", async ({
  page,
}) => {
  await page.goto("/");
  const projects = page.locator("#projects-section");

  await expect(featuredHeading(page)).toHaveText("toeps.id");
  await expect(projects.locator("[data-project-row]")).toHaveCount(5);

  // The featured panel keeps the published live link.
  await expect(
    projects.locator(`${FEATURED} a`, { hasText: "View Live" }),
  ).toHaveAttribute("href", "https://app.toeps.id");

  // Compact rows keep their live/source links and a Project details control.
  const yoga = projects.locator('[data-project-row="yoga-gnn"]');
  await expect(yoga.getByRole("link", { name: "View Live" })).toHaveAttribute(
    "href",
    "https://yoga-gnn-nabilfikrisp.vercel.app/",
  );
  await expect(yoga.getByRole("link", { name: "Source Code" })).toHaveAttribute(
    "href",
    "https://github.com/nabilfikrisp/yoga-gnn-app",
  );
  await expect(
    yoga.getByRole("button", { name: "Project details for Yoga GNN" }),
  ).toBeVisible();
});

test("promotes a project in place on click and Enter without changing the URL", async ({
  page,
}) => {
  await page.goto("/");
  const url = page.url();
  const projects = page.locator("#projects-section");

  // Click promotes the row to the featured panel and returns the old one.
  await projects.locator('[data-project-row="twostrap"]').getByRole("button", {
    name: "Project details for Twostrap.id",
  }).click();
  await expect(featuredHeading(page)).toHaveText("Twostrap.id");
  await expect(projects.locator('[data-project-row="toeps"]')).toHaveCount(1);
  await expect(projects.locator(`${FEATURED} img`)).toHaveAttribute(
    "src",
    /twostrap\.png$/,
  );

  // Keyboard activation promotes another project and focuses its heading.
  const yogaButton = projects
    .locator('[data-project-row="yoga-gnn"]')
    .getByRole("button", { name: "Project details for Yoga GNN" });
  await yogaButton.scrollIntoViewIfNeeded();
  await yogaButton.focus();
  await page.keyboard.press("Enter");
  await expect(featuredHeading(page)).toHaveText("Yoga GNN");
  await expect(featuredHeading(page)).toBeFocused();
  await expect(projects.locator('[data-project-row="twostrap"]')).toHaveCount(1);

  // The promoted panel is visible under the sticky masthead.
  const panelBox = await page.locator(FEATURED).boundingBox();
  const headerBox = await page.locator("header").first().boundingBox();
  expect(panelBox).not.toBeNull();
  expect(headerBox).not.toBeNull();
  expect(panelBox!.y).toBeGreaterThanOrEqual(headerBox!.y + headerBox!.height - 1);

  // No route change occurred.
  expect(page.url()).toBe(url);
});

test("promotes a project immediately when motion is reduced", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const url = page.url();

  await page
    .locator('[data-project-row="dicoding-forum"]')
    .getByRole("button", { name: "Project details for Dicoding Forum" })
    .click();

  await expect(featuredHeading(page)).toHaveText("Dicoding Forum");
  expect(page.url()).toBe(url);
});

test("shows a promoted project's details directly in the featured panel", async ({
  page,
}) => {
  await page.goto("/");
  const projects = page.locator("#projects-section");
  const featured = projects.locator(FEATURED);

  // The starting panel shows its stack without a disclosure.
  await expect(featured.locator("details")).toHaveCount(0);
  await expect(featured).toContainText(
    "React, TypeScript, Tailwind CSS, NestJS, PostgreSQL",
  );

  await projects.locator('[data-project-row="yoga-gnn"]').getByRole("button", {
    name: "Project details for Yoga GNN",
  }).click();
  await expect(featuredHeading(page)).toHaveText("Yoga GNN");

  // The thesis note, year, stack, and screenshot are visible in the panel.
  await expect(featured.locator("details")).toHaveCount(0);
  await expect(featured).toContainText(
    "Thesis: Implementation of Graph Neural Network in Yoga Pose Classification System",
  );
  await expect(featured).toContainText("2024");
  await expect(featured).toContainText(
    "React, TypeScript, Tailwind CSS, Python (Flask, PyTorch)",
  );
  await expect(featured.locator("img")).toHaveAttribute(
    "src",
    /yoga-gnn\.png$/,
  );
});

test("exposes the desktop masthead links and footer contact details", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });

  for (const name of ["Experience", "Skills", "Projects"]) {
    await expect(nav.getByRole("link", { name, exact: true })).toBeVisible();
  }
  await expect(nav.getByRole("link", { name: "Blog", exact: true })).toHaveAttribute(
    "href",
    /\/blogs$/,
  );

  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("link", { name: "mnabilfikrisp@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:mnabilfikrisp@gmail.com",
  );
  await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/mnabilfikrisp/",
  );
  await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/nabilfikrisp",
  );
  await expect(footer.getByRole("link", { name: "Back to top" })).toHaveAttribute(
    "href",
    "#page-top",
  );
});

test("opens and closes the compact menu with the keyboard on narrow screens", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const menu = page.locator("details.compact-nav");
  const summary = menu.locator("summary");
  await expect(summary).toBeVisible();
  await expect(menu).not.toHaveAttribute("open");

  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("open", "");
  await expect(menu.getByRole("link", { name: "Skills" })).toBeVisible();

  // Escape closes and returns focus to the summary.
  await page.keyboard.press("Escape");
  await expect(menu).not.toHaveAttribute("open");
  await expect(summary).toBeFocused();

  // Following an in-page link closes the menu and jumps to the section.
  await page.keyboard.press("Enter");
  await menu.getByRole("link", { name: "Projects" }).click();
  await expect(menu).not.toHaveAttribute("open");
  await expect(page).toHaveURL(/#projects-section$/);
});
