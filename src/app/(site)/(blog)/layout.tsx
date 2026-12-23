import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import "@/features/blog/blog.css";

/** Editorial blog shell, isolated from the homepage and baseline 404. */
export default function BlogSiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      id="page-top"
      data-shell="editorial"
      className="homepage-surface blog-surface flex flex-1 flex-col"
    >
      <Navbar
        variant="editorial"
        section="blog"
      />
      <main className="flex min-w-0 flex-1 flex-col">{children}</main>
      <Footer variant="blog" />
    </div>
  );
}
