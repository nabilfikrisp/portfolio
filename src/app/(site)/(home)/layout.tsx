import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { HomepageBackground } from "@/features/portfolio/background/homepage-background";

/**
 * The approved homepage owns its masthead, footer, and surface colours. Other
 * routes (blogs, articles, 404) keep the baseline shell from `../layout.tsx`.
 */
export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      id="page-top"
      data-shell="editorial"
      className="homepage-surface homepage-background-surface flex flex-1 flex-col"
    >
      <HomepageBackground />
      <Navbar variant="editorial" />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer variant="editorial" />
    </div>
  );
}
