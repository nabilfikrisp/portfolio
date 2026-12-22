import { expect, test } from "@playwright/test";

const projectTitles = [
  "toeps.id",
  "Twostrap.id",
  "Fullstack Open Course",
  "Yoga GNN",
  "Tripl",
  "Dicoding Forum",
];

test("keeps project summaries in order and opens the first project's details", async ({
  page,
}) => {
  await page.goto("/");
  const projects = page.getByRole("region", { name: "Projects" });

  await expect(projects.getByRole("heading", { level: 3 })).toHaveText(
    projectTitles,
  );
  await expect(projects.locator("details[open]")).toHaveCount(1);
  const first = projects.getByRole("article", { name: "toeps.id" });
  await expect(first.locator("details")).toHaveAttribute("open", "");
  await expect(
    first.getByRole("img", { name: "toeps.id screenshot" }),
  ).toBeVisible();

  const yoga = projects.getByRole("article", { name: "Yoga GNN" });
  await expect(yoga.locator("details")).not.toHaveAttribute("open");
  await expect(yoga.getByRole("link", { name: "View Live" })).toHaveAttribute(
    "href",
    "https://yoga-gnn-nabilfikrisp.vercel.app/",
  );
  await expect(yoga.getByRole("link", { name: "Source Code" })).toHaveAttribute(
    "href",
    "https://github.com/nabilfikrisp/yoga-gnn-app",
  );
});

test("uses one in-place project frame without changing order or focus", async ({
  page,
}) => {
  await page.goto("/");
  const url = page.url();
  const projects = page.getByRole("region", { name: "Projects" });
  const first = projects.getByRole("article", { name: "toeps.id" });
  const yoga = projects.getByRole("article", { name: "Yoga GNN" });
  const details = yoga.locator("details");
  const trigger = yoga.locator("summary");
  const thesis = yoga.getByText(
    "Thesis: Implementation of Graph Neural Network in Yoga Pose Classification System",
  );

  await expect(thesis).toBeHidden();
  await trigger.evaluate((element) =>
    element.scrollIntoView({ block: "center" }),
  );
  await trigger.focus();
  const triggerTopBefore = await trigger.evaluate(
    (element) => element.getBoundingClientRect().top,
  );
  await trigger.press("Enter");

  await expect(details).toHaveAttribute("open", "");
  await expect(thesis).toBeVisible();
  await expect(yoga.getByText("2024", { exact: true })).toBeVisible();
  await expect(
    yoga.getByText("React, TypeScript, Tailwind CSS, Python (Flask, PyTorch)"),
  ).toBeVisible();
  await expect(
    yoga.getByRole("img", { name: "Yoga GNN screenshot" }),
  ).toHaveAttribute("src", /yoga-gnn\.png$/);
  await expect(trigger).toBeFocused();
  await expect(first.locator("details")).not.toHaveAttribute("open");
  await expect(projects.locator("details[open]")).toHaveCount(1);
  await expect(yoga.locator("[data-portfolio-frame]")).toBeVisible();
  await expect(first.locator("[data-portfolio-frame]")).toBeHidden();
  await expect(projects.getByRole("heading", { level: 3 })).toHaveText(
    projectTitles,
  );
  await expect(page).toHaveURL(url);
  const triggerTopAfter = await trigger.evaluate(
    (element) => element.getBoundingClientRect().top,
  );
  expect(Math.abs(triggerTopAfter - triggerTopBefore)).toBeLessThanOrEqual(2);

  await trigger.press("Space");
  await expect(details).not.toHaveAttribute("open");
  await expect(thesis).toBeHidden();
  await expect(projects.locator("details[open]")).toHaveCount(0);
});

test("slides the active frame in both sections and respects reduced motion", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const animate = HTMLElement.prototype.animate;
    HTMLElement.prototype.animate = function (keyframes, options) {
      if (
        this.hasAttribute("data-portfolio-frame") &&
        Array.isArray(keyframes)
      ) {
        this.setAttribute(
          "data-tested-motion",
          String(keyframes[0]?.transform),
        );
      }
      return animate.call(this, keyframes, options);
    };
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  for (const [sectionName, firstTitle, nextTitle] of [
    ["Projects", "toeps.id", "Twostrap.id"],
    [
      "Case Studies",
      "Automating certificates on toeps.id",
      "Building the Twostrap.id checkout",
    ],
  ]) {
    const section = page.getByRole("region", { name: sectionName });
    const first = section.getByRole("article", { name: firstTitle });
    const next = section.getByRole("article", { name: nextTitle });
    const firstFrame = first.locator("[data-portfolio-frame]");
    const nextFrame = next.locator("[data-portfolio-frame]");

    await next.locator("summary").click();
    await expect(nextFrame).toHaveAttribute(
      "data-tested-motion",
      /^translateY\(-[\d.]+px\) scaleY/,
    );
    await expect(firstFrame).toBeHidden();

    await first.locator("summary").press("Enter");
    await expect(firstFrame).toHaveAttribute(
      "data-tested-motion",
      /^translateY\([\d.]+px\) scaleY/,
    );
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  const yoga = page.getByRole("article", { name: "Yoga GNN" });
  await yoga.locator("summary").click();
  await expect(yoga.locator("details")).toHaveAttribute("open", "");
  const yogaFrame = yoga.locator("[data-portfolio-frame]");
  await expect(yogaFrame).toBeVisible();
  await expect(yogaFrame).not.toHaveAttribute("data-tested-motion");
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
  await expect(
    nav.getByRole("link", { name: "Blog", exact: true }),
  ).toHaveAttribute("href", /\/blogs$/);

  const footer = page.getByRole("contentinfo");
  await expect(
    footer.getByRole("link", { name: "mnabilfikrisp@gmail.com" }),
  ).toHaveAttribute("href", "mailto:mnabilfikrisp@gmail.com");
  await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/mnabilfikrisp/",
  );
  await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/nabilfikrisp",
  );
  await expect(
    footer.getByRole("link", { name: "Back to top" }),
  ).toHaveAttribute("href", "#page-top");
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
