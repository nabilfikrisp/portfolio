import { HOSTING_URL } from "@/lib/config/links";
import { postService } from "@/lib/post";

// Keep the published sitemap index and its existing child URL.
export const dynamic = "force-static";

export function GET() {
  const paths = [
    "",
    "/blogs",
    ...postService
      .getPostSlugs()
      .map((slug) => `/blogs/${encodeURIComponent(slug)}`),
  ];
  const entries = paths.map((path) => {
    const settings =
      path === "/blogs"
        ? "<changefreq>weekly</changefreq><priority>1</priority>"
        : "<priority>0.7</priority>";
    return `<url><loc>${HOSTING_URL}${path}</loc>${settings}</url>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
