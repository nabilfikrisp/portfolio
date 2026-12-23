# Portfolio revamp

**Current status · Revamp verified on development**

Last updated 2026-12-23

`development` includes the approved technical SEO and architecture changes and all seven [project skills](workflow/skills.md). The Phase 4 quality checks are also in `development` at `3770065`.

**Next step** — The verified blog accessibility fix in `development` is ready for a separately approved release. The production sitemap check passed after the Cloudflare Pages build command was corrected.

## Phases

| Phase                              | Status   | Milestone                                                                                                                        |
| ---------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 0 · Baseline                       | Complete | Captured the original static export at `e2962ca` for comparison across six public pages and the 404.                             |
| 1 · Dependency modernization       | Complete | Merged `8944f1b` into local `development`. Clean install, lint, typecheck, build, and audit passed.                              |
| 2 · Technical SEO                  | Complete | Initial fixes merged in `8944f1b`. Automatic sitemap generation and regression tests merged in `22cd97e`.                        |
| 3 · Architecture and readable code | Complete | Shared layout, feature folders, server-side post reader, and organized styles implemented in `ff01fa4`.                          |
| 4 · Automated quality checks       | Complete | Desktop and mobile Playwright checks, sitemap tests, and [development CI](../.github/workflows/quality.yml) merged in `3770065`. |
| 5 · Impeccable design discovery    | Complete | The homepage mockup and direction are approved.                                                                                  |
| 6 · Design implementation          | Complete | The approved homepage and combined résumé content were verified locally and merged through `67fa349`.                            |
| 7 · Final verification             | Complete | Local verification and production sitemap checks passed. The approved blog accessibility fix is in `development`.                |

## Phase 8 · Homepage harbor route

**Status · Complete on local `development`**

The decorative homepage route docks at all eight main sections and Contact. The widths reviewed were 375, 768, 1280, and 1920 px. The narrow layouts use a single gutter. Chromium checks covered clearance, docking and reversing, reduced motion, resizing, and content expansion. The static export matches `development` at `c23a521` for content, links, assets, and SEO metadata. The browser also confirmed that disabling résumé PDF prefetch removes the failed App Router request.

The approved candidate `32e6cc7` was squashed into `development`. Publishing requires separate approval.

## Phase 9 · Boat and pier artwork

**Status · Complete on local `development`**

The homepage route used the supplied low-poly boat and harbor SVGs. The shoreline marker was shortened to fit narrow gutters.

Lint, typecheck, static export, three sitemap checks, and 40 Playwright tests passed. Chromium confirmed nine docking stops, clearance at 375, 768, 1280, and 1920 px, and the existing reverse and reduced-motion behavior. The before-and-after review covers both themes. All eight exported HTML files match the baseline for content, links, image references, and SEO metadata. The SVGs are the only additions to the public assets.

The approved candidate `90f33f2` was squashed into `development`.

## Phase 10 · Remove the homepage harbor route

**Status · Complete on local `development`**

The homepage boat, piers, shoreline marker, and scroll path were removed along with their code and SVGs. The résumé prefetch fix from Phase 8 is still in place.

Lint, typecheck, the static build, three sitemap checks, and 40 Playwright tests passed. All eight exported HTML files match `a83d62e` for content, links, image references, and SEO metadata. In both themes, Chromium confirmed identical content geometry at 375, 768, 1280, and 1920 px and no requests for the removed artwork.

The approved candidate `7f24a06` was squashed into `development`.

## Phase 11 · Homepage curve shine

**Status · Complete on local `development`**

The homepage keeps its sage curve and adds faint arcs in the opposite margin. A single shine follows the main curve as visitors scroll. The static curves remain visible with reduced motion. The blog keeps the original sage curve.

Lint, typecheck, static export, three sitemap checks, and 42 Chromium tests passed. All eight exported HTML files match `64f2b71` for content, links, image references, and SEO metadata. Homepage section geometry matched at 375, 768, 1280, and 1920 px in both themes. Blog archive screenshots matched in both themes at 1280 px.

The approved candidate `e6653ff` was squashed into `development`.

## Phase 4 evidence

Follow the [development verification commands](workflow/verification.md#run-development-quality-checks) to reproduce these results on Node 24.

- Clean install, lint, typecheck, build, all three sitemap tests, and all 16 browser tests (Chromium desktop and mobile) passed locally.
- All eight exported HTML files matched the baseline for content and metadata. Stylesheets, assets, robots instructions, and sitemap files matched byte for byte.
- The [hosted development CI run for `bc5d533`](https://github.com/nabilfikrisp/portfolio/actions/runs/51270128154) passed on Node 24, including the browser suite and sitemap tests.
- Tests run separately from the Cloudflare Pages build. CI triggers are limited to pushes to `development` and pull requests targeting it.

## Phase 7 evidence

- `bc5d533` is on `development` and `main`. The six public pages and the 404 served by Cloudflare match the local export for content, links, image references, metadata, and structured data. The four articles also match the pre-redesign export for article text and links. All six public pages have their own canonical URL.
- Chromium reported zero horizontal page overflow across the six public routes at 320, 390, 1044, and 1440 px in both themes.
- The blog fix adjusts two low-contrast syntax colors and makes plain code blocks focusable. All 16 axe scans of the four articles passed on mobile and desktop in both themes. Keyboard scrolling and the focus outline passed in both themes. Static build, typecheck, three sitemap tests, and two focused blog browser tests passed. All eight HTML exports matched `bc5d533` for content and SEO.
- A cold mobile Chromium run with 4× CPU slowdown and a 1.6 Mbps connection measured LCP of 1.07 s on the homepage, 0.96 s on the blog archive, and 1.79 s on the syntax-highlight article. CLS was zero on all three routes in this local run.
- The first production deployment of `bc5d533` ran `npx next build` and skipped sitemap generation. After the Pages build command changed to `pnpm build` and the same commit was redeployed, both sitemap URLs returned HTTP 200 with XML. The index points to the child sitemap, which contains the same six unique public URLs as the local export. Production `robots.txt` advertises the sitemap index.

## Review merged work

- **Homepage hero identity** — Squashed into local `development`. The portrait sits beside the full name, handle, and complete South Jakarta location. The engineering role remains the main heading. Static export, sitemap, and four focused browser tests passed.
- **Editorial blog and expanded project cards** — Squashed together into local `development`. The archive and articles share the homepage's editorial design and retain their published content, URLs, and SEO metadata. Expanded project cards have edge-to-edge screenshots, and Projects and Case Studies each keep one card open.
- **Inline portfolio details** — Squashed into `development` at `9e5364b` and fast-forwarded into local `main`. Projects and Case Studies keep their order and open one detail at a time. The active frame slides between rows and updates immediately when reduced motion is enabled. Lint, typecheck, static export, sitemap, and 14 focused desktop and mobile browser checks passed.
- **Homepage update** — Squashed into `development` at `0676818` and fast-forwarded into local `main` with the Case Studies update. The update aligns homepage SEO and Experience summaries, adds skill entries and credential link icons, and introduces the continuous editorial background. The new résumé is linked from the homepage, with the original PDF URL still served. Lint, typecheck, static export, sitemap tests, and focused browser checks passed.
- **Case Studies** — The four selectable case studies reached local `development` through `334eb90`. The static export and focused desktop and mobile interaction checks passed.
- **Architecture diff** — Run `git diff 8395141 ff01fa4` to review the export comparison and refactor. Run `git diff 0320fb1 177740f` to review the skill snapshots and their build exclusions.
- **Verification** — Clean install, lint, typecheck, build, sitemap tests, and audit passed. All eight HTML files matched the baseline. All 32 Chromium screenshot pairs matched across desktop and mobile, light and dark themes, both experience tabs, all blog pages, and the 404.
- **Merge status** — The approved architecture, project skills, automated quality checks, and homepage redesign are in local `development` and `main`.

## Keeping this tracker current

Update this file when a phase starts, a review is ready, or a merge changes the status. Record the evidence, outstanding work, and next step. Mark implementation work complete only after verification and merge into `development`. Keep detailed procedures in the [handbook](README.md).
