import { expect, test, type Page } from "@playwright/test";

const FEATURED = "#case-study-featured";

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

test("starts with the certificate case and three compact rows", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("#case-studies");
  const featured = section.locator(FEATURED);

  await expect(featuredHeading(page)).toHaveText(
    "Automating certificates on toeps.id",
  );
  await expect(section.locator("[data-case-study-row]")).toHaveCount(3);

  // The default panel keeps the published Problem/Solution/Result copy.
  await expect(featured).toContainText(
    "Generating certificates took manual work.",
  );
  await expect(featured).toContainText(
    "I automated certificate generation and made the PDFs available instantly.",
  );
  await expect(featured.locator("strong")).toHaveText("2+ hours");
  await expect(featured.locator("dd").last()).toHaveText(
    "2+ hours of manual work saved daily.",
  );

  for (const row of await section.locator("[data-case-study-row]").all()) {
    await expect(
      row.getByRole("button", { name: /^Case details for / }),
    ).toBeVisible();
  }

  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth + 1,
    ),
  ).toBe(true);
});

test("promotes a case in place on click and Enter without changing the URL", async ({
  page,
}) => {
  await page.goto("/");
  const url = page.url();
  const section = page.locator("#case-studies");
  const featured = section.locator(FEATURED);

  await section
    .locator('[data-case-study-row="btn-baas"]')
    .getByRole("button", {
      name: "Case details for Resolving Bank BTN's BaaS integration defects",
    })
    .click();

  await expect(featuredHeading(page)).toHaveText(
    "Resolving Bank BTN's BaaS integration defects",
  );
  await expect(featured).toContainText("~300 defects");
  await expect(featured).toContainText("about 60% of the SIT backlog.");
  await expect(
    section.locator('[data-case-study-row="toeps-certificates"]'),
  ).toHaveCount(1);

  // Keyboard activation promotes another case and focuses its heading.
  const twostrapButton = section
    .locator('[data-case-study-row="twostrap-checkout"]')
    .getByRole("button", {
      name: "Case details for Building the Twostrap.id checkout",
    });
  await twostrapButton.scrollIntoViewIfNeeded();
  await twostrapButton.focus();
  await page.keyboard.press("Enter");
  await expect(featuredHeading(page)).toHaveText(
    "Building the Twostrap.id checkout",
  );
  await expect(featuredHeading(page)).toBeFocused();
  await expect(section.locator('[data-case-study-row="btn-baas"]')).toHaveCount(
    1,
  );

  // The promoted panel is visible under the sticky masthead.
  const panelBox = await section.locator(FEATURED).boundingBox();
  const headerBox = await page.locator("header").first().boundingBox();
  expect(panelBox).not.toBeNull();
  expect(headerBox).not.toBeNull();
  expect(panelBox!.y).toBeGreaterThanOrEqual(
    headerBox!.y + headerBox!.height - 1,
  );

  // No route change occurred.
  expect(page.url()).toBe(url);
});

test("animates the title swap when motion is allowed", async ({ page }) => {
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
    .locator('[data-case-study-row="dicoding-mentoring"]')
    .getByRole("button", {
      name: "Case details for Personalizing mentoring at Dicoding",
    })
    .click();

  await expect(featuredHeading(page)).toHaveText(
    "Personalizing mentoring at Dicoding",
  );
  await expect(page.locator(FEATURED)).toContainText("4.8/5");
  await expect(page.locator(FEATURED)).toContainText("23 students");
  await expect
    .poll(() => page.evaluate(() => window.viewTransitionProbe?.count ?? 0))
    .toBeGreaterThan(0);
});

test("still swaps the case when the browser has no View Transitions", async ({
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
    .locator('[data-case-study-row="twostrap-checkout"]')
    .getByRole("button", {
      name: "Case details for Building the Twostrap.id checkout",
    })
    .click();

  await expect(featuredHeading(page)).toHaveText(
    "Building the Twostrap.id checkout",
  );
  await expect(page.locator(FEATURED)).toContainText("1,000+ transactions");
  await expect(page.locator(FEATURED)).toContainText("1,300+ users");
  await expect(
    page.locator('[data-case-study-row="toeps-certificates"]'),
  ).toHaveCount(1);
  expect(page.url()).toBe(url);
});

test("promotes a case immediately when motion is reduced", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const url = page.url();

  await page
    .locator('[data-case-study-row="btn-baas"]')
    .getByRole("button", {
      name: "Case details for Resolving Bank BTN's BaaS integration defects",
    })
    .click();

  await expect(featuredHeading(page)).toHaveText(
    "Resolving Bank BTN's BaaS integration defects",
  );
  expect(page.url()).toBe(url);
});
