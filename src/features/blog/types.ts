export interface Author {
  name: string;
  picture: string;
}

export interface Post {
  slug: string;
  title: string;
  date: string;
  coverImage: string;
  author: Author;
  excerpt: string;
  ogImage: {
    url: string;
  };
  content: string;
}

/** A post as listed on the blog index: no body and no cover metadata. */
export type PostSummary = Pick<Post, "slug" | "title" | "date" | "excerpt">;
