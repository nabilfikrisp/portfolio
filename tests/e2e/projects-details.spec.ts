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
  await expect(projects.locator('button[aria-expanded="true"]')).toHaveCount(1);
  const first = projects.getByRole("article", { name: "toeps.id" });
  await expect(first.getByRole("button")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(
    first.getByRole("img", { name: "toeps.id screenshot" }),
  ).toBeVisible();

  const yoga = projects.getByRole("article", { name: "Yoga GNN" });
  await expect(yoga.getByRole("button")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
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
  const details = yoga.getByRole("button");
  const trigger = yoga.getByRole("button");
  const thesis = yoga.getByText(
    "Thesis: Implementation of Graph Neural Network in Yoga Pose Classification System",
  );

  await expect(yoga.locator(".portfolio-disclosure")).toHaveAttribute(
    "inert",
    "",
  );
  await trigger.evaluate((element) =>
    element.scrollIntoView({ block: "center" }),
  );
  await trigger.focus();
  await trigger.press("Enter");

  await expect(details).toHaveAttribute("aria-expanded", "true");
  await expect(thesis).toBeVisible();
  await expect(yoga.getByText("2024", { exact: true })).toBeVisible();
  await expect(yoga.getByRole("list")).toHaveText(
    "ReactTypeScriptTailwind CSSPython (Flask, PyTorch)",
  );
  await expect(
    yoga.getByRole("img", { name: "Yoga GNN screenshot" }),
  ).toHaveAttribute("src", /yoga-gnn\.png$/);
  await expect(trigger).toBeFocused();
  await expect(first.getByRole("button")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await expect(projects.locator('button[aria-expanded="true"]')).toHaveCount(1);
  await expect(yoga.locator("[data-portfolio-frame]")).toBeVisible();
  await expect(first.locator("[data-portfolio-frame]")).toBeHidden();
  await expect(projects.getByRole("heading", { level: 3 })).toHaveText(
    projectTitles,
  );
  await expect(page).toHaveURL(url);
  await expect(trigger).toHaveAttribute("aria-disabled", "true");
  await trigger.press("Space");
  await expect(details).toHaveAttribute("aria-expanded", "true");
  await expect(thesis).toBeVisible();
  await expect(projects.locator('button[aria-expanded="true"]')).toHaveCount(1);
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

    await expect(next.locator(".portfolio-disclosure")).toHaveCSS(
      "transition-duration",
      "0.5s",
    );
    await expect(next.locator(".portfolio-disclosure")).toHaveCSS(
      "transition-timing-function",
      "cubic-bezier(0.16, 1, 0.3, 1)",
    );
    await next.getByRole("button").click();
    await expect(nextFrame).toHaveAttribute(
      "data-tested-motion",
      /^translateY\(-[\d.]+px\)$/,
    );
    await expect(firstFrame).toBeHidden();

    await first.getByRole("button").press("Enter");
    await expect(firstFrame).toHaveAttribute(
      "data-tested-motion",
      /^translateY\([\d.]+px\)$/,
    );
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  const yoga = page.getByRole("article", { name: "Yoga GNN" });
  await yoga.getByRole("button").click();
  await expect(yoga.getByRole("button")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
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

test("keeps project actions together and screenshots flush at review widths", async ({
  page,
}) => {
  for (const width of [1044, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const yoga = page.getByRole("article", { name: "Yoga GNN" });
    await yoga.getByRole("button").click();
    const geometry = await yoga.evaluate((article) => {
      const rect = article.getBoundingClientRect();
      const image = article.querySelector("img")!;
      const imageRect = image.getBoundingClientRect();
      const actions = Array.from(article.querySelectorAll("a, button")).map(
        (control) => {
          const box = control.getBoundingClientRect();
          return { top: box.top, height: box.height };
        },
      );
      const panel = article.querySelector(".portfolio-disclosure")!;
      const list = article.querySelector("ul")!;
      return {
        actions,
        left: imageRect.left - rect.left,
        right: rect.right - imageRect.right,
        bottom: rect.bottom - imageRect.bottom,
        ratio: imageRect.width / imageRect.height,
        position: getComputedStyle(image).objectPosition,
        transition: getComputedStyle(panel).transitionDuration,
        overflow: document.documentElement.scrollWidth > innerWidth,
        stack: {
          row: getComputedStyle(list).rowGap,
          column: getComputedStyle(list).columnGap,
        },
      };
    });
    expect(geometry.actions).toHaveLength(3);
    expect(new Set(geometry.actions.map((action) => action.top)).size).toBe(1);
    expect(geometry.actions.every((action) => action.height >= 44)).toBe(true);
    expect(geometry.left).toBe(0);
    expect(geometry.right).toBe(0);
    expect(geometry.bottom).toBe(0);
    expect(geometry.ratio).toBeCloseTo(width === 390 ? 4 / 3 : 29 / 10, 2);
    expect(geometry.position).toBe(width === 390 ? "22% 0%" : "50% 0%");
    expect(geometry.transition).toBe("0s");
    expect(geometry.stack).toEqual({ row: "4px", column: "24px" });
    expect(geometry.overflow).toBe(false);
    const trigger = yoga.getByRole("button");
    await expect(trigger).toHaveAttribute("type", "button");
    await expect(trigger).toHaveAttribute(
      "aria-controls",
      "project-yoga-gnn-details",
    );
    await expect(yoga.locator(".portfolio-disclosure")).not.toHaveAttribute(
      "inert",
    );
  }
});
