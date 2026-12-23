# Verify a change

Use pnpm and the repository lockfile. Check `package.json` for available scripts.

- **Documentation only** — Check changed links, formatting, and the focused diff.
- **Code** — Run lint, typecheck, and tests for the code paths changed. Build when the change affects rendering or the static export. Use the full suite in CI and during local review when the change affects behavior across features.
- **Dependencies** — Also run `pnpm install --frozen-lockfile` in a clean checkout and `pnpm audit`.
- **Site changes** — Compare the relevant baseline and candidate exports for text, headings, links, asset references, and [technical SEO](../engineering/content-and-seo.md). Check layout at the screen widths and themes affected by the change. Capture screenshots for the user's visual review when requested.

Record what passed, what changed intentionally, and what remains unverified in the [review handoff](review-and-merge.md).

## Review before the final checks

1. Identify the behaviors at risk and the smallest checks that cover them. Review the diff and batch fixes before the final build.
2. Have one person or agent run the final checks. Reuse an existing baseline and passing results when the inputs to the checks still match. After a follow-up edit, rerun the checks that depend on it.
3. Keep full logs locally. In the agent context and handoff, report the candidate commit or diff, commands, pass or fail counts, and key measurements. For failures, include the failing test or error and the surrounding lines needed to diagnose it.

## Compare a refactor with the previous export

Use an existing export of the baseline when available. Otherwise build it before changing code and copy `out/` to a separate directory outside the project. After building the candidate, run:

```sh
pnpm compare:exports /path/to/baseline/out
```

The second argument defaults to the current `out/`. The comparison checks every exported HTML path, body text, headings, links, image attributes, metadata, and structured data. It ignores styles and framework scripts. Use the same build date and timezone for both versions when possible, since the footer year and displayed dates can affect comparisons. Check affected interactions separately.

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
