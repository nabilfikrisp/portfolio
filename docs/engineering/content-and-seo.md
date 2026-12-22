# Protect published content and search metadata

Use the current baseline export to distinguish intended SEO repairs from unintended changes.

- Preserve visible text, factual claims, Markdown and frontmatter in `_posts/`, assets, alt text, links, slugs, and public URLs. Ask first if a fix requires changing them.
- Fix technical SEO defects when discovered. Record the original behavior, the expected result, and any intentional differences.
- Check the actual Cloudflare Pages export in `out/`. Every public page should have its own canonical URL, matching social metadata, and accurate structured data. An article must never inherit the homepage canonical.
- Check that the 404 page is excluded from indexing. Verify that `robots.txt` points to the sitemap index and that its child sitemap covers the public routes.

Follow the [verification guide](../workflow/verification.md) to compare builds.
