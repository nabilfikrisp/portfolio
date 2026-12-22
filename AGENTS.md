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
| Choose a design, React, or browser skill                     | [Project skills](docs/workflow/skills.md)              |
| Start a phase, prepare a review, or record a merge           | [Update the roadmap](docs/roadmap.md)                  |
| Write or review code, interfaces, or types                   | [Readable code](docs/engineering/readable-code.md)     |
| Add, move, or share code                                     | [Architecture](docs/engineering/architecture.md)       |
| Change routes, content rendering, metadata, or static output | [Content and SEO](docs/engineering/content-and-seo.md) |
| Run checks or compare builds                                 | [Verification](docs/workflow/verification.md)          |
| Prepare a branch for review or merge                         | [Review and merge](docs/workflow/review-and-merge.md)  |
