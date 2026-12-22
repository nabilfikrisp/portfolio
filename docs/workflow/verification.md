# Verify a change

Use pnpm and the repository lockfile. Check `package.json` for available scripts.

- **Documentation only** — Check changed links, formatting, and the focused diff.
- **Code** — Run `pnpm lint`, `pnpm typecheck`, `pnpm build`, and relevant tests.
- **Dependencies** — Also run `pnpm install --frozen-lockfile` in a clean checkout and `pnpm audit`.
- **Site changes** — Compare the baseline and candidate static exports. Check text, heading order, links, image attributes, and [technical SEO](../engineering/content-and-seo.md). Verify desktop and mobile layouts, both themes, and affected interactions. For refactors, compare screenshots at matching viewport sizes.

Record what passed, what changed intentionally, and what remains unverified in the [review handoff](review-and-merge.md).

## Compare a refactor with the previous export

Before changing code, run `pnpm build` on the baseline and copy `out/` to a separate directory outside the project. After building the candidate, run:

```sh
pnpm compare:exports /path/to/baseline/out
```

The second argument defaults to the current `out/`. The comparison checks every exported HTML path, body text, headings, links, images, metadata, and structured data. It ignores styles and framework scripts. Use the same build date and timezone for both versions when possible, since the footer year and displayed dates can affect comparisons. Check interactive content such as the Education tab separately.

## Run development quality checks

Install the project dependencies and Chromium, then build and check the static export.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm lint
pnpm typecheck
pnpm build
pnpm test:sitemap
pnpm test:e2e
```

On Linux, run `pnpm exec playwright install --with-deps chromium` if the browser's system libraries are missing. After editing the site, run `pnpm build` again before testing the export.

The browser suite serves `out/` on localhost and checks desktop and mobile layouts, theme persistence, experience tabs, blog navigation, and the 404. Playwright stores its HTML report in `playwright-report/` and failure details in `test-results/`.

The [GitHub Actions workflow](../../.github/workflows/quality.yml) runs on pushes to `development` and pull requests targeting `development`. Cloudflare Pages can keep using `pnpm build` to generate the deployable site and sitemap. The sitemap and browser tests run through their own commands.
