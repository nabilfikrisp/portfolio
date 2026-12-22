# Verify a change

Use pnpm and the repository lockfile. Check `package.json` for available scripts.

- **Documentation only** — Check changed links, formatting, and the focused diff.
- **Code** — Run `pnpm lint`, `pnpm typecheck`, `pnpm build`, and relevant tests.
- **Dependencies** — Also run `pnpm install --frozen-lockfile` in a clean checkout and `pnpm audit`.
- **Site changes** — Compare the baseline and candidate static exports. Check text, heading order, links, image attributes, and [technical SEO](../engineering/content-and-seo.md). Verify desktop and mobile layouts, both themes, and affected interactions. For refactors, compare screenshots at matching viewport sizes.

Record what passed, what changed intentionally, and what remains unverified in the [review handoff](review-and-merge.md).
