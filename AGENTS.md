# Portfolio engineering rules

These rules apply throughout this repository, including work delegated to other agents. Read them before making changes. Pass the relevant rules to workers who cannot see this file.

## Write for the next reader

A maintainer should be able to find a feature, read its public contract, and understand the normal path and failure cases without asking the author or reading every implementation detail.

- **Keep explicit interfaces for services and feature boundaries.** An interface is a map of what the system can do. A single implementation is a valid reason to keep a useful contract. Preserve the blog post service interface when reorganizing the blog.
- Name contracts by their responsibility. For example, a reader looking for how posts are retrieved should be able to find a `PostReader` contract next to its implementation. Use domain names consistently across folders, interfaces, functions, and tests.
- Declare inputs, return types, and absence explicitly at public boundaries. Use `interface` for object contracts and `type` for unions and derived types. Keep one source of truth for each domain model.
- Give functions one clear job. Make the main path easy to follow, handle exceptional cases early, and give side effects descriptive names. Prefer direct control flow over clever expressions or layers of forwarding functions.
- Use short comments or JSDoc for decisions, invariants, ordering, units, and failure behavior that the signature cannot express. Keep them accurate when behavior changes. Skip comments that repeat the code.
- Choose examples and test names that explain observable behavior, such as “a missing post returns null” or “each article uses its own canonical URL.”

For example, this illustrates the existing blog service contract. The method names describe the operations. The comments capture what a caller would otherwise have to discover in the filesystem code.

```ts
interface PostInterface {
  /** Published Markdown filenames without the .md extension. */
  getPostSlugs(): string[];

  /** Newest publication date first. */
  getAllPosts(): Post[];

  /** Returns null for an unknown slug. File read and parsing errors propagate. */
  getPostBySlug(slug: string): Post | null;
}
```

Keep the actual contract in TypeScript. Update this example if the contract changes.

## Put code where readers will look

Apply this organization when adding or moving code. Keep unrelated migrations out of small changes.

- `src/app/` owns routes, layouts, metadata entry points, and page composition. Keep file access, Markdown conversion, and schema construction out of page components.
- `src/features/` owns feature-specific UI, data, types, contracts, and logic. Keep related files together. For example, work and education cards belong with the portfolio experience section. Blog file access and Markdown processing belong in `blog/server/`.
- `src/components/` owns shared layout, theme, SEO, and UI components. Keep shadcn primitives in `src/components/ui/`. Shared components must be usable without importing a feature.
- `src/config/` owns site-wide settings and links. `src/lib/` holds shared utilities. Keep feature-specific helpers with their callers. Prefer direct imports to broad re-export files.
- `src/styles/` holds shared styles. Preserve cascade order, theme behavior, and existing values when splitting stylesheets.
- Use kebab-case filenames, PascalCase components and interfaces, camelCase functions, and `import type` for type-only imports. Follow Next.js naming conventions for special files.
- Default to Server Components. Put client boundaries around the interactive parts. Keep filesystem access and build-time dependencies out of client code.

## Preserve the published site

- Freeze visible content, factual claims, posts and frontmatter, assets, alt text, links, slugs, and public URLs unless the user explicitly authorizes changes. Preserve the design during maintenance and refactoring.
- Preserve the Next.js static export for Cloudflare Pages. Check the generated files in `out/`.
- Address technical SEO defects as soon as they are found. Verify canonicals, social metadata, structured data, indexing directives, and sitemap coverage in exported HTML and XML. Document intentional differences. Ask before a fix would change copy, facts, or public URLs.

## Verify and hand off

- Use pnpm and the repository lockfile. Check available scripts in `package.json`. For code changes, run `pnpm lint`, `pnpm typecheck`, `pnpm build`, and relevant tests. For dependency changes, also verify a clean frozen-lockfile install and run `pnpm audit`.
- For refactors, compare the baseline and candidate exports for content, headings, links, image attributes, and SEO. Check desktop and mobile layouts, both themes, and affected interactions. Record what was checked and what remains unverified.
- Give the user a reproducible way to review the change before merging. Provide the base and candidate commits, a focused diff, and verification commands. For site changes, provide working before-and-after previews. For documentation-only changes, a file link and diff are sufficient.
- Work on a dedicated branch based on `development`. Preserve unrelated local changes and staged files. Keep commits focused.
- **Wait for explicit user approval before every merge.** Approval to implement, successful checks, and approval of an earlier merge do not authorize a merge. Integrate into `development` first. Never merge a work branch directly into `main`. Obtain separate authorization before publishing or deploying.
