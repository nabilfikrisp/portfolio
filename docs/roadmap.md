# Portfolio revamp

**Current focus · Architecture and automated checks**

Last updated 2026-12-22

The baseline and dependency upgrade are complete. The initial SEO fixes are in `development`. The automatic sitemap, its regression tests, and the engineering handbook are ready for review on `refactor/architecture`. The source folders and design are still unchanged.

**Next step** — Capture repeatable content checks before moving components. Start with the experience section, keeping its data, types, and UI together. Preserve the blog service interface and compare each refactor with the baseline.

## Phases

| Phase                              | Status      | Milestone                                                                                                                                                                              |
| ---------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 · Baseline                       | Complete    | Captured the original static export at `e2962ca` for comparison across six public pages and the 404.                                                                                   |
| 1 · Dependency modernization       | Complete    | Merged `8944f1b` into local `development`. Clean install, lint, typecheck, build, and audit passed.                                                                                    |
| 2 · Technical SEO                  | In review   | Canonicals, social metadata, structured data, and 404 indexing landed in `8944f1b`. Automatic sitemap generation and coverage checks await merge in `22cd97e`.                         |
| 3 · Architecture and readable code | In progress | [Folder ownership](engineering/architecture.md) and [interface conventions](engineering/readable-code.md) documented. Feature moves, shared layout, and blog rendering cleanup remain. |
| 4 · Automated quality checks       | In progress | [Sitemap tests](../tests/seo/sitemap.test.mjs) run during the candidate build. Content, browser, and CI checks remain.                                                                 |
| 5 · Impeccable design discovery    | Planned     | Define the audience, critique the current experience, and agree on a visual direction before implementation.                                                                           |
| 6 · Design implementation          | Planned     | Apply the approved direction to the portfolio and blog across screen sizes and themes while preserving content and URLs.                                                               |
| 7 · Final verification             | Planned     | Check accessibility, performance, interactions, responsive layouts, content, SEO, and the Cloudflare Pages static export.                                                              |

## Review the current work

- **Base:** `development` at `8944f1b`. The handbook was added in `ff79d30` and organized in `10a7301`.
- **Sitemap:** Run `git diff 10a7301 22cd97e` and `pnpm build`. The candidate discovered a temporary page and post automatically. All 12 desktop and mobile screenshot comparisons matched the baseline.
- **Decision pending:** Explicit approval is required before merging into `development`. Nothing has been deployed.

## Keeping this tracker current

Update this file when a phase starts, a review is ready, or a merge changes the status. Record the evidence, outstanding work, and next step. Mark implementation work complete only after verification and merge into `development`. Keep detailed procedures in the [handbook](README.md).
