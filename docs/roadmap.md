# Portfolio revamp

**Current focus · Revised homepage review**

Last updated 2026-12-22

`development` includes the approved technical SEO and architecture changes and all seven [project skills](workflow/skills.md). The Phase 4 quality checks are also in `development` at `3770065`.

**Next step** — Review the revised homepage on `design/impeccable-discovery`. Work and Education stack vertically, Datacakra stays expanded, and other work entries reveal bullets in place. The [approved section mockup](design/homepage-sections-approved.html) guides the updated header, Skills, Projects, and footer. Project selection animates in place. The build and focused homepage checks passed locally. Merge approval and the first hosted [development CI run](../.github/workflows/quality.yml) are pending.

## Phases

| Phase                              | Status      | Milestone                                                                                                                        |
| ---------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 0 · Baseline                       | Complete    | Captured the original static export at `e2962ca` for comparison across six public pages and the 404.                             |
| 1 · Dependency modernization       | Complete    | Merged `8944f1b` into local `development`. Clean install, lint, typecheck, build, and audit passed.                              |
| 2 · Technical SEO                  | Complete    | Initial fixes merged in `8944f1b`. Automatic sitemap generation and regression tests merged in `22cd97e`.                        |
| 3 · Architecture and readable code | Complete    | Shared layout, feature folders, server-side post reader, and organized styles implemented in `ff01fa4`.                          |
| 4 · Automated quality checks       | Complete    | Desktop and mobile Playwright checks, sitemap tests, and [development CI](../.github/workflows/quality.yml) merged in `3770065`. |
| 5 · Impeccable design discovery    | Complete    | The homepage mockup and direction are approved.                                                                                  |
| 6 · Design implementation          | In progress | The approved homepage and combined résumé content are implemented and verified locally. Review and merge approval are pending.   |
| 7 · Final verification             | Planned     | Check accessibility, performance, interactions, responsive layouts, content, SEO, and the Cloudflare Pages static export.        |

## Phase 4 evidence

Follow the [development verification commands](workflow/verification.md#run-development-quality-checks) to reproduce these results on Node 24.

- Clean install, lint, typecheck, build, all three sitemap tests, and all 16 browser tests (Chromium desktop and mobile) passed locally.
- All eight exported HTML files matched the baseline for content and metadata. Stylesheets, assets, robots instructions, and sitemap files matched byte for byte.
- The [development CI workflow](../.github/workflows/quality.yml) configuration passed validation. The first hosted run is pending.
- Tests run separately from the Cloudflare Pages build. CI triggers are limited to pushes to `development` and pull requests targeting it.

## Review merged work

- **Architecture diff** — Run `git diff 8395141 ff01fa4` to review the export comparison and refactor. Run `git diff 0320fb1 177740f` to review the skill snapshots and their build exclusions.
- **Verification** — Clean install, lint, typecheck, build, sitemap tests, and audit passed. All eight HTML files matched the baseline. All 32 Chromium screenshot pairs matched across desktop and mobile, light and dark themes, both experience tabs, all blog pages, and the 404.
- **Merge status** — The approved architecture, project skills, and automated quality checks are in local `development`.

## Keeping this tracker current

Update this file when a phase starts, a review is ready, or a merge changes the status. Record the evidence, outstanding work, and next step. Mark implementation work complete only after verification and merge into `development`. Keep detailed procedures in the [handbook](README.md).
