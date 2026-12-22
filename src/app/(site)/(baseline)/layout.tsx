import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

/** Baseline shell shared by the blog index, articles, and 404 page. */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-my-background flex min-h-screen flex-col subpixel-antialiased">
      <Navbar />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </div>
  );
}
