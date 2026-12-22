# Portfolio rules

- Read the relevant guides below before editing. Give delegated workers the same rules and relevant guides.
- Preserve published content, assets, links, and URLs unless explicitly authorized. Keep the design unchanged during maintenance and refactoring.
- Preserve the Next.js static export for Cloudflare Pages. Address technical SEO defects when found.
- Keep explicit interfaces for services and feature boundaries so readers can understand the system from its contracts.
- Work on a dedicated branch from `development`. Preserve unrelated local and staged changes.
- Provide a reproducible review and **wait for explicit user approval before every merge**. Merge into `development` first. Publishing and deployment require separate authorization.

## Read by task

| Task                                                         | Guide                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------ |
| Choose a design, shadcn, React, or browser skill             | [Project skills](docs/workflow/skills.md)              |
| Start a phase, prepare a review, or record a merge           | [Update the roadmap](docs/roadmap.md)                  |
| Write or review code, interfaces, or types                   | [Readable code](docs/engineering/readable-code.md)     |
| Add, move, or share code                                     | [Architecture](docs/engineering/architecture.md)       |
| Change routes, content rendering, metadata, or static output | [Content and SEO](docs/engineering/content-and-seo.md) |
| Run checks or compare builds                                 | [Verification](docs/workflow/verification.md)          |
| Prepare a branch for review or merge                         | [Review and merge](docs/workflow/review-and-merge.md)  |
| Brief or work as a delegated agent                           | [Delegation](docs/workflow/delegation.md)              |
| Coordinate implementation and integrated review              | [Orchestrator](docs/workflow/orchestrator.md)          |

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
