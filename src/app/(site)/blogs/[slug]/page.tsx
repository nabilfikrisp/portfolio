import { JsonLd } from "@/components/seo/json-ld";
import { PostBody } from "@/features/blog/components/post-body";
import { PostHeader } from "@/features/blog/components/post-header";
import { getPostMetadata } from "@/features/blog/metadata";
import markdownToHtml from "@/features/blog/server/markdown";
import { postReader } from "@/features/blog/server/posts";
import { buildPostJsonLd } from "@/features/blog/structured-data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type ArticlePageProps = PageProps<"/blogs/[slug]">;

async function getArticle({ params }: ArticlePageProps) {
  const { slug } = await params;
  return postReader.getPostBySlug(slug) ?? notFound();
}

export default async function ArticlePage(props: ArticlePageProps) {
  const post = await getArticle(props);
  const content = await markdownToHtml(post.content);

  return (
    <article className="flex flex-1 flex-col">
      <JsonLd data={buildPostJsonLd(post)} />
      <PostHeader
        title={post.title}
        coverImage={post.coverImage}
        date={post.date}
        author={post.author}
      />
      <PostBody content={content} />
    </article>
  );
}

export async function generateMetadata(
  props: ArticlePageProps,
): Promise<Metadata> {
  return getPostMetadata(await getArticle(props));
}

export async function generateStaticParams() {
  return postReader.getPostSlugs().map((slug) => ({ slug }));
}
