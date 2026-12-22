import { ThemeToggle } from "@/components/theme/theme-toggle";
import { EDITORIAL_NAV_LINKS } from "./nav-links";
import { CompactNav } from "./navbar-compact";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface NavbarProps {
  /** `editorial` renders the approved homepage masthead; other routes keep the baseline header. */
  variant?: "baseline" | "editorial";
}

export function Navbar({ variant = "baseline" }: NavbarProps) {
  if (variant === "editorial") {
    return <EditorialNavbar />;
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

function EditorialNavbar() {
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
          href="#page-top"
          className="text-my-ink font-heading focus-visible:outline-my-focus mr-auto text-[23px] leading-none font-[650] tracking-[-0.035em] focus-visible:outline-3 focus-visible:outline-offset-3 hover:cursor-pointer not-motion-safe:hover:underline"
        >
          nabilfikrisp
        </Link>

        <ul className="hidden items-center gap-[clamp(12px,2.3vw,30px)] min-[620px]:flex">
          {EDITORIAL_NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-my-ink focus-visible:outline-my-focus flex min-h-11 items-center text-[0.875rem] font-bold underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-3"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <CompactNav links={EDITORIAL_NAV_LINKS} />

        <ThemeToggle variant="editorial" />
      </nav>
    </header>
  );
}
