# Protect published content and search metadata

Use the current baseline export to distinguish intended SEO repairs from unintended changes.

- Preserve visible text, factual claims, Markdown and frontmatter in `_posts/`, assets, alt text, links, slugs, and public URLs. Ask first if a fix requires changing them.
- Fix technical SEO defects when discovered. Record the original behavior, the expected result, and any intentional differences.
- Check the actual Cloudflare Pages export in `out/`. Every public page should have its own canonical URL, matching social metadata, and accurate structured data. An article must never inherit the homepage canonical.
- Check that the 404 page is excluded from indexing. Verify that `robots.txt` points to the sitemap index and that its child sitemap covers the public routes.

Follow the [verification guide](../workflow/verification.md) to compare builds.

## Automatic sitemap generation

Run `pnpm build` to export the site and generate `robots.txt`, `sitemap.xml`, and `sitemap-0.xml` in `out/`. Run `pnpm test:sitemap` separately to check those files against the exported HTML. Development CI runs the check after each build.

New public pages and Markdown posts are discovered automatically. For a deliberately non-indexable route, set its robots metadata and exclude it in `next-sitemap.config.js`. Keep generated files out of `public/` so stale copies cannot enter the export.
