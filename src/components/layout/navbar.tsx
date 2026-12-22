import { ThemeToggle } from "@/components/theme/theme-toggle";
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
    <header className="border-my-ink bg-my-shell sticky top-0 z-50 border-b-2">
      <nav
        className={cn(
          "max-width-app flex min-h-14 items-center gap-3.5",
          "motion-safe:animate-spring-down",
        )}
      >
        <Link
          href="/"
          className={cn(
            "text-my-ink font-heading mr-auto text-[23px] leading-none font-[650] tracking-[-0.035em] hover:cursor-pointer",
            "not-motion-safe:hover:underline",
          )}
        >
          nabilfikrisp
        </Link>

        <ul className="ml-auto flex w-fit items-center gap-3.5">
          <li>
            <ThemeToggle variant="editorial" />
          </li>
          <li>
            <Link
              href="/blogs"
              className="text-my-ink focus-visible:outline-my-focus inline-grid min-h-11 min-w-11 place-content-center font-bold underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-3"
            >
              Blog
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
