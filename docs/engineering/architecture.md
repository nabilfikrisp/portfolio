# Where code belongs

Apply this organization when adding or moving code. Keep unrelated migrations out of small changes.

- `src/app/` owns routes, layouts, metadata entry points, and page composition. Keep file access, Markdown conversion, and schema construction out of page components.
- `src/features/` owns feature-specific UI, data, types, contracts, and logic. Keep related files together. For example, work and education cards belong with the portfolio experience section. Blog file access and Markdown processing belong in `blog/server/`.
- `src/components/` owns shared layout, theme, SEO, and UI components. Keep shadcn primitives in `src/components/ui/`. Shared components must be usable without importing a feature.
- `src/config/` owns site-wide settings and links. `src/lib/` holds shared utilities. Keep feature-specific helpers with their callers. Prefer direct imports to broad re-export files.
- `src/styles/` holds shared styles. Preserve cascade order, theme behavior, and existing values when splitting stylesheets.
- Default to Server Components. Put client boundaries around the interactive parts. Keep filesystem access and build-time dependencies out of client code.

## Where to start reading

- [Homepage](../../src/app/%28site%29/%28home%29/page.tsx) composes the portfolio sections. The [experience section](../../src/features/portfolio/experience/experience-section.tsx) passes server-rendered timelines into the interactive tabs.
- [PostReader](../../src/features/blog/server/post-reader.ts) describes the blog API. Its [Markdown implementation](../../src/features/blog/server/posts.ts) validates frontmatter before the article page renders it. The blog owns its metadata and structured data.
- [Global styles](../../src/styles/globals.css) list the stylesheets in cascade order. Start with tokens for theme values and Markdown styles for article typography.
