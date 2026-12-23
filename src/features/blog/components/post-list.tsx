import Link from "next/link";
import { getPostPath } from "../constants";
import type { PostSummary } from "../types";
import { DateFormatter } from "./date-formatter";

interface Props {
  posts: PostSummary[];
}

export function PostList({ posts }: Props) {
  return posts.map((post) => (
    <article
      className="blog-post-row"
      key={post.slug}
    >
      <div className="blog-post-date">
        <DateFormatter dateString={post.date} />
      </div>
      <h3 className="blog-post-title">
        <Link
          href={getPostPath(post.slug)}
          className="blog-title-link"
        >
          {post.title}
        </Link>
      </h3>
      <p className="blog-post-excerpt">{post.excerpt}</p>
    </article>
  ));
}
