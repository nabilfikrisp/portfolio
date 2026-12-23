import { JsonLd } from "@/components/seo/json-ld";
import { PROFILE_PICTURE_URL } from "@/config/links";
import { PostList } from "@/features/blog/components/post-list";
import { blogIndexMetadata } from "@/features/blog/metadata";
import { postReader } from "@/features/blog/server/posts";
import { buildBlogIndexJsonLd } from "@/features/blog/structured-data";
import type { Metadata } from "next";

export const metadata: Metadata = blogIndexMetadata;

export default function BlogPage() {
  const allPosts = postReader.getAllPosts();

  return (
    <div className="max-width-app blog-index w-full flex-1">
      <JsonLd data={buildBlogIndexJsonLd()} />
      <header className="blog-index-header">
        <div className="blog-profile">
          <img
            className="h-28 w-28 object-cover"
            src={PROFILE_PICTURE_URL}
            alt="profile-picture"
            title="Profile Picture"
            width={160}
            height={160}
          />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="blog-index-title">nabilfikrisp</h1>
          <p className="blog-index-intro">
            Learning journey, coding experiments, and lessons learned
          </p>
        </div>
      </header>

      <div className="blog-posts">
        <h2 className="blog-section-title">Blog Posts</h2>
        <PostList posts={allPosts} />
      </div>
    </div>
  );
}
