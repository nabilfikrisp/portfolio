import { HOSTING_URL } from "@/lib/consts";
import markdownToHtml from "@/lib/md-to-html";
import { postService } from "@/lib/post";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostBody } from "../_components/post-body";
import { PostHeader } from "../_components/post-header";

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function Post(props: Params) {
  const params = await props.params;
  const post = postService.getPostBySlug(params.slug);

  if (!post) {
    return notFound();
  }

  const content = await markdownToHtml(post.content);

  const postUrl = `${HOSTING_URL}/blogs/${post.slug}`;
  const postedDate = new Date(post.date);
  const datePublished = Number.isNaN(postedDate.getTime())
    ? undefined
    : postedDate.toISOString();

  const jsonLd = {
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
    ...(datePublished ? { datePublished } : {}),
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: post.author.name,
      url: HOSTING_URL,
    },
    publisher: {
      "@type": "Person",
      name: "nabilfikrisp",
      url: HOSTING_URL,
      image: new URL(post.author.picture, HOSTING_URL).href,
    },
  };

  return (
    <article className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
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

export async function generateMetadata(props: Params): Promise<Metadata> {
  const params = await props.params;
  const post = postService.getPostBySlug(params.slug);

  if (!post) {
    return notFound();
  }

  const title = `nabilfikrisp | blogs - ${post.title}`;
  const postUrl = `${HOSTING_URL}/blogs/${post.slug}`;
  const imageUrl = new URL(post.ogImage.url, HOSTING_URL).href;
  const publishedTime = new Date(post.date);
  const validDate = !Number.isNaN(publishedTime.getTime());

  return {
    title,
    description: post.excerpt,
    alternates: {
      canonical: `/blogs/${post.slug}`,
    },
    openGraph: {
      title,
      description: post.excerpt,
      type: "article",
      url: postUrl,
      siteName: "nabilfikrisp",
      locale: "en_US",
      images: [
        {
          url: post.ogImage.url,
          alt: post.title,
        },
      ],
      ...(validDate
        ? {
            publishedTime: publishedTime.toISOString(),
            authors: [post.author.name],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.excerpt,
      images: [imageUrl],
      site: "@nabilfikrisp",
    },
  };
}

export async function generateStaticParams() {
  return postService.getPostSlugs().map((slug) => ({ slug }));
}
