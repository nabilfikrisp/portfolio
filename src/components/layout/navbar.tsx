import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { EDITORIAL_NAV_LINKS } from "./nav-links";
import { CompactNav } from "./navbar-compact";

interface NavbarProps {
  /** `editorial` shares the approved masthead across the homepage and blog. */
  variant?: "baseline" | "editorial";
  /** Blog routes link back to homepage sections and mark the archive active. */
  section?: "home" | "blog";
}

export function Navbar({
  variant = "baseline",
  section = "home",
}: NavbarProps) {
  if (variant === "editorial") {
    return <EditorialNavbar section={section} />;
  }

  return (
    <header className="border-b-my-accent-green sticky top-0 z-50 border-b py-3 backdrop-blur-sm">
      <nav
        className={cn(
          "max-width-app flex items-center gap-4",
          "motion-safe:animate-spring-down",
        )}
      >
        <Link
          href="/"
          className={cn(
            "text-my-accent-green font-heading hover:text-my-accent-green/70 mr-auto text-3xl font-semibold tracking-tighter hover:cursor-pointer",
            "duration-500 motion-safe:hover:rotate-2",
            "not-motion-safe:hover:underline",
          )}
        >
          nabilfikrisp
        </Link>

        <ul className="ml-auto flex w-fit items-center gap-4 text-xl font-medium">
          <li>
            <ThemeToggle />
          </li>
          <li
            className={cn(
              "text-my-accent-green font-heading hover:text-my-accent-green/70",
              "duration-500 motion-safe:hover:rotate-2",
              "not-motion-safe:hover:underline",
            )}
          >
            <Link href="/blogs">Blog</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function EditorialNavbar({ section }: { section: "home" | "blog" }) {
  const links =
    section === "blog"
      ? EDITORIAL_NAV_LINKS.map((link) => ({
          ...link,
          href: link.href.startsWith("#") ? `/${link.href}` : link.href,
        }))
      : EDITORIAL_NAV_LINKS;
  return (
    <header
      data-site-header
      className="border-my-rule bg-my-shell sticky top-0 z-50 border-b"
    >
      <nav
        aria-label="Main"
        className="max-width-app flex min-h-[61px] items-center gap-3.5"
      >
        <Link
          href={section === "blog" ? "/" : "#page-top"}
          className="text-my-ink font-heading focus-visible:outline-my-focus mr-auto text-[23px] leading-none font-[650] tracking-[-0.035em] hover:cursor-pointer not-motion-safe:hover:underline focus-visible:outline-3 focus-visible:outline-offset-3"
        >
          nabilfikrisp
        </Link>

        <ul className="hidden items-center gap-[clamp(12px,2.3vw,30px)] min-[620px]:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={
                  section === "blog" && link.href === "/blogs"
                    ? "location"
                    : undefined
                }
                className="text-my-ink focus-visible:outline-my-focus flex min-h-11 items-center text-[0.875rem] font-bold underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 aria-[current=location]:underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <CompactNav
          links={links}
          activeHref={section === "blog" ? "/blogs" : undefined}
        />

        <ThemeToggle variant="editorial" />
      </nav>
    </header>
  );
}
