# Portfolio revamp

**Current focus · Automated quality checks**

Last updated 2026-12-22

Local `development` includes the approved technical SEO and architecture changes, along with all seven [project skills](workflow/skills.md). The redesign has not started.

**Next step** — Make browser checks repeatable in the repository and automate verification in CI.

## Phases

| Phase                              | Status      | Milestone                                                                                                                                        |
| ---------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0 · Baseline                       | Complete    | Captured the original static export at `e2962ca` for comparison across six public pages and the 404.                                             |
| 1 · Dependency modernization       | Complete    | Merged `8944f1b` into local `development`. Clean install, lint, typecheck, build, and audit passed.                                              |
| 2 · Technical SEO                  | Complete    | Initial fixes merged in `8944f1b`. Automatic sitemap generation and regression tests merged in `22cd97e`.                                        |
| 3 · Architecture and readable code | Complete    | Shared layout, feature folders, server-side post reader, and organized styles implemented in `ff01fa4`.                                          |
| 4 · Automated quality checks       | In progress | Sitemap tests and [export comparison](workflow/verification.md) implemented. Browser tests ran locally. A committed browser suite and CI remain. |
| 5 · Impeccable design discovery    | Planned     | Define the audience, critique the current experience, and agree on a visual direction before implementation.                                     |
| 6 · Design implementation          | Planned     | Apply the approved direction to the portfolio and blog across screen sizes and themes while preserving content and URLs.                         |
| 7 · Final verification             | Planned     | Check accessibility, performance, interactions, responsive layouts, content, SEO, and the Cloudflare Pages static export.                        |

## Review merged work

- **Architecture diff** — Run `git diff 8395141 ff01fa4` to review the export comparison and refactor. Run `git diff 0320fb1 177740f` to review the skill snapshots and their build exclusions.
- **Verification** — Clean install, lint, typecheck, build, sitemap tests, and audit passed. All eight HTML files matched the baseline. All 32 Chromium screenshot pairs matched across desktop and mobile, light and dark themes, both experience tabs, all blog pages, and the 404.
- **Merge status** — The approved `refactor/architecture` and `chore/project-skills` branches are included in local `development`.

## Keeping this tracker current

Update this file when a phase starts, a review is ready, or a merge changes the status. Record the evidence, outstanding work, and next step. Mark implementation work complete only after verification and merge into `development`. Keep detailed procedures in the [handbook](README.md).
