import type { Post } from "./types";

export const BLOG_INDEX_TITLE = "nabilfikrisp | blogs";
export const BLOG_INDEX_DESCRIPTION =
  "nabilfikrisp's learning journey, coding experiments, and lessons learned as a fullstack developer";

export const AUTHOR_NAME = "nabilfikrisp";
export const AUTHOR_TWITTER_HANDLE = "@nabilfikrisp";

/** Route of the blog index. */
export const BLOG_INDEX_PATH = "/blogs";

/** Public route of one article. */
export function getPostPath(slug: Post["slug"]): string {
  return `${BLOG_INDEX_PATH}/${slug}`;
}

/** Title shared by the index metadata, social cards, and structured data. */
export function getPostMetaTitle(title: Post["title"]): string {
  return `${BLOG_INDEX_TITLE} - ${title}`;
}
