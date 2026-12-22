# Write code for the next reader

A maintainer should be able to find a feature, read its public contract, and understand the normal path and failure cases without asking the author or reading every implementation detail.

- **Keep explicit interfaces for services and feature boundaries.** An interface is a map of what the system can do. Keep a useful contract even when it has only one implementation. Preserve the blog post service interface when reorganizing the blog.
- Name contracts by their responsibility. For example, a reader looking for how posts are retrieved should be able to find a `PostReader` contract next to its implementation. Use domain names consistently across folders, interfaces, functions, and tests.
- Declare inputs, return types, and absence explicitly at public boundaries. Use `interface` for object contracts and `type` for unions and derived types. Keep one source of truth for each domain model.
- Use kebab-case filenames, PascalCase components and interfaces, camelCase functions, and `import type` for type-only imports. Follow Next.js naming conventions for special files.
- Give functions one clear job. Make the main path easy to follow, handle exceptional cases early, and give side effects descriptive names. Prefer direct control flow over clever expressions or layers of forwarding functions.
- Use short comments or JSDoc for decisions, invariants, ordering, units, and failure behavior that the signature cannot express. Keep them accurate when behavior changes. Skip comments that repeat the code.
- Choose examples and test names that explain observable behavior, such as “a missing post returns null” or “each article uses its own canonical URL.”

For example, this illustrates the existing blog service contract. The method names describe the operations. The comments capture what a caller would otherwise have to discover in the filesystem code.

```ts
interface PostReader {
  /** Published Markdown filenames without the .md extension. */
  getPostSlugs(): string[];

  /** Newest publication date first. */
  getAllPosts(): Post[];

  /** Returns null for an unknown slug. File read and parsing errors propagate. */
  getPostBySlug(slug: string): Post | null;
}
```

See the [PostReader contract](../../src/features/blog/server/post-reader.ts) for the source of truth.
