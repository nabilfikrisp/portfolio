import { HOSTING_URL, PROFILE_PICTURE_URL } from "@/config/links";
import type { Metadata } from "next";
import {
  AUTHOR_NAME,
  AUTHOR_TWITTER_HANDLE,
  BLOG_INDEX_DESCRIPTION,
  BLOG_INDEX_PATH,
  BLOG_INDEX_TITLE,
  getPostMetaTitle,
  getPostPath,
} from "./constants";
import type { Post } from "./types";

/** Social image for the blog index: the profile picture as an absolute URL. */
const BLOG_INDEX_IMAGE_URL = `${HOSTING_URL}${PROFILE_PICTURE_URL}`;

export const blogIndexMetadata: Metadata = {
  title: BLOG_INDEX_TITLE,
  description: BLOG_INDEX_DESCRIPTION,
  openGraph: {
    title: BLOG_INDEX_TITLE,
    description: BLOG_INDEX_DESCRIPTION,
    type: "website",
    url: `${HOSTING_URL}${BLOG_INDEX_PATH}`,
    siteName: AUTHOR_NAME,
    locale: "en_US",
    images: [
      {
        url: BLOG_INDEX_IMAGE_URL,
        alt: `${AUTHOR_NAME} profile picture`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BLOG_INDEX_TITLE,
    description: BLOG_INDEX_DESCRIPTION,
    images: [BLOG_INDEX_IMAGE_URL],
    site: AUTHOR_TWITTER_HANDLE,
  },
  alternates: {
    canonical: BLOG_INDEX_PATH,
  },
};

export function getPostMetadata(post: Post): Metadata {
  const title = getPostMetaTitle(post.title);
  const postUrl = `${HOSTING_URL}${getPostPath(post.slug)}`;
  const imageUrl = new URL(post.ogImage.url, HOSTING_URL).href;

  return {
    title,
    description: post.excerpt,
    alternates: {
      canonical: getPostPath(post.slug),
    },
    openGraph: {
      title,
      description: post.excerpt,
      type: "article",
      url: postUrl,
      siteName: AUTHOR_NAME,
      locale: "en_US",
      images: [
        {
          url: post.ogImage.url,
          alt: post.title,
        },
      ],
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author.name],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.excerpt,
      images: [imageUrl],
      site: AUTHOR_TWITTER_HANDLE,
    },
  };
}
