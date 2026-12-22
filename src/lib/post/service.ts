import type { Post } from "@/lib/types";
import fs from "fs";
import matter from "gray-matter";
import { dump, load } from "js-yaml";
import { join } from "path";
import type { PostInterface } from "./interface";

const postsDirectory = join(process.cwd(), "_posts");

export class PostService implements PostInterface {
  private parseFrontmatter(content: string) {
    return matter(content, {
      engines: {
        yaml: {
          parse: (str: string) => load(str) as Record<string, unknown>,
          stringify: (obj) => dump(obj),
        },
      },
    });
  }

  getPostSlugs(): string[] {
    return fs
      .readdirSync(postsDirectory, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
      .map((entry) => entry.name.slice(0, -3));
  }

  getAllPosts(): Post[] {
    const slugs = this.getPostSlugs();
    return slugs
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
    const { data, content } = this.parseFrontmatter(fileContents);
    return { ...(data as Post), slug, content };
  }
}
