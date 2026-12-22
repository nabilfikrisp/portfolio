import { isValid, parseISO } from "date-fns";
import fs from "fs";
import matter from "gray-matter";
import { dump, load } from "js-yaml";
import { join } from "path";
import type { Post } from "../types";
import type { PostReader } from "./post-reader";

const postsDirectory = join(process.cwd(), "_posts");

function parsePost(slug: string, fileContents: string): Post {
  const { data, content } = matter(fileContents, {
    engines: {
      yaml: {
        parse: (source: string) => load(source) as Record<string, unknown>,
        stringify: (value) => dump(value),
      },
    },
  });

  function requiredText(field: string, value: unknown): string {
    if (typeof value !== "string" || !value.trim()) {
      throw new Error(
        `Invalid post "${slug}.md": expected text in "${field}".`,
      );
    }
    return value;
  }

  const date = requiredText("date", data.date);
  if (!isValid(parseISO(date)) || Number.isNaN(Date.parse(date))) {
    throw new Error(
      `Invalid post "${slug}.md": expected an ISO date in "date".`,
    );
  }

  return {
    slug,
    content,
    date,
    title: requiredText("title", data.title),
    excerpt: requiredText("excerpt", data.excerpt),
    coverImage: requiredText("coverImage", data.coverImage),
    author: {
      name: requiredText("author.name", data.author?.name),
      picture: requiredText("author.picture", data.author?.picture),
    },
    ogImage: { url: requiredText("ogImage.url", data.ogImage?.url) },
  };
}

class MarkdownPostReader implements PostReader {
  getPostSlugs(): string[] {
    return fs
      .readdirSync(postsDirectory, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
      .map((entry) => entry.name.slice(0, -3));
  }

  getAllPosts(): Post[] {
    return this.getPostSlugs()
      .map((slug) => this.readPost(slug))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  getPostBySlug(slug: string): Post | null {
    return this.getPostSlugs().includes(slug) ? this.readPost(slug) : null;
  }

  private readPost(slug: string): Post {
    const fileContents = fs.readFileSync(
      join(postsDirectory, `${slug}.md`),
      "utf8",
    );
    return parsePost(slug, fileContents);
  }
}

export const postReader: PostReader = new MarkdownPostReader();
