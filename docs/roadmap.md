# Portfolio revamp

**Current focus · Homepage integrated into main locally**

Last updated 2026-12-22

`development` includes the approved technical SEO and architecture changes and all seven [project skills](workflow/skills.md). The Phase 4 quality checks are also in `development` at `3770065`.

**Next step** — Final verification of the local release candidate. The approved homepage reached `development` through `67fa349`, then `main` was fast-forwarded from `development`. The static build and 16 focused Projects browser checks passed in an isolated checkout. The first hosted [development CI run](../.github/workflows/quality.yml) is pending.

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
| 7 · Final verification             | Planned  | Check accessibility, performance, interactions, responsive layouts, content, SEO, and the Cloudflare Pages static export.        |

## Phase 4 evidence

Follow the [development verification commands](workflow/verification.md#run-development-quality-checks) to reproduce these results on Node 24.

- Clean install, lint, typecheck, build, all three sitemap tests, and all 16 browser tests (Chromium desktop and mobile) passed locally.
- All eight exported HTML files matched the baseline for content and metadata. Stylesheets, assets, robots instructions, and sitemap files matched byte for byte.
- The [development CI workflow](../.github/workflows/quality.yml) configuration passed validation. The first hosted run is pending.
- Tests run separately from the Cloudflare Pages build. CI triggers are limited to pushes to `development` and pull requests targeting it.

## Review merged work

- **Editorial blog and expanded project cards** — Squashed together into local `development`. The archive and articles share the homepage's editorial design and retain their published content, URLs, and SEO metadata. Expanded project cards have edge-to-edge screenshots, and Projects and Case Studies each keep one card open.
- **Inline portfolio details** — Squashed into `development` at `9e5364b` and fast-forwarded into local `main`. Projects and Case Studies keep their order and open one detail at a time. The active frame slides between rows and updates immediately when reduced motion is enabled. Lint, typecheck, static export, sitemap, and 14 focused desktop and mobile browser checks passed.
- **Homepage update** — Squashed into `development` at `0676818` and fast-forwarded into local `main` with the Case Studies update. The update aligns homepage SEO and Experience summaries, adds skill entries and credential link icons, and introduces the continuous editorial background. The new résumé is linked from the homepage, with the original PDF URL still served. Lint, typecheck, static export, sitemap tests, and focused browser checks passed.
- **Case Studies** — The four selectable case studies reached local `development` through `334eb90`. The static export and focused desktop and mobile interaction checks passed.
- **Architecture diff** — Run `git diff 8395141 ff01fa4` to review the export comparison and refactor. Run `git diff 0320fb1 177740f` to review the skill snapshots and their build exclusions.
- **Verification** — Clean install, lint, typecheck, build, sitemap tests, and audit passed. All eight HTML files matched the baseline. All 32 Chromium screenshot pairs matched across desktop and mobile, light and dark themes, both experience tabs, all blog pages, and the 404.
- **Merge status** — The approved architecture, project skills, automated quality checks, and homepage redesign are in local `development` and `main`.

## Keeping this tracker current

Update this file when a phase starts, a review is ready, or a merge changes the status. Record the evidence, outstanding work, and next step. Mark implementation work complete only after verification and merge into `development`. Keep detailed procedures in the [handbook](README.md).
