import type { Post } from "../types";

interface Props {
  content: Post["content"];
}

export function PostBody({ content }: Props) {
  return (
    <div
      className="markdown blog-prose"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
