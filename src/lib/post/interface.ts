import type { Post } from "@/lib/types";

export interface PostInterface {
  getAllPosts(): Post[];
  getPostBySlug(slug: string): Post | null;
  getPostSlugs(): string[];
}
