import type { Post } from "../types";

export interface PostReader {
  /** Published Markdown filenames without the .md extension. */
  getPostSlugs(): string[];

  /** Newest publication date first. */
  getAllPosts(): Post[];

  /** Returns null for an unknown slug. File read and parsing errors propagate. */
  getPostBySlug(slug: string): Post | null;
}
