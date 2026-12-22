import { HOSTING_URL } from "@/config/links";
import {
  AUTHOR_NAME,
  BLOG_INDEX_DESCRIPTION,
  BLOG_INDEX_PATH,
  BLOG_INDEX_TITLE,
  getPostPath,
} from "./constants";
import type { Post } from "./types";

/** Structured data for the blog index page (`Blog`). */
export function buildBlogIndexJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: BLOG_INDEX_TITLE,
    description: BLOG_INDEX_DESCRIPTION,
    url: `${HOSTING_URL}${BLOG_INDEX_PATH}`,
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: AUTHOR_NAME,
      url: HOSTING_URL,
    },
  };
}

/** Structured data for one article (`BlogPosting`). */
export function buildPostJsonLd(post: Post): Record<string, unknown> {
  const postUrl = `${HOSTING_URL}${getPostPath(post.slug)}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: postUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    image: new URL(post.ogImage.url, HOSTING_URL).href,
    datePublished: new Date(post.date).toISOString(),
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: post.author.name,
      url: HOSTING_URL,
    },
    publisher: {
      "@type": "Person",
      name: AUTHOR_NAME,
      url: HOSTING_URL,
      image: new URL(post.author.picture, HOSTING_URL).href,
    },
  };
}
