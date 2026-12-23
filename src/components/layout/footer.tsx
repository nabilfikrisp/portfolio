import { Separator } from "@/components/ui/separator";
import { EMAIL, EXTERNAL_LINKS } from "@/config/links";
import { cn } from "@/lib/utils";
import { HeartIcon } from "lucide-react";
import Link from "next/link";

/** Contact links in the approved footer order. */
const FOOTER_LINKS = [
  { label: "LinkedIn", href: EXTERNAL_LINKS.LINKED_IN.href },
  { label: "GitHub", href: EXTERNAL_LINKS.GITHUB.href },
] as const;

interface FooterProps {
  /** The blog preserves baseline footer content on the editorial colour palette. */
  variant?: "baseline" | "editorial" | "blog";
}

export function Footer({ variant = "baseline" }: FooterProps) {
  const currentYear = new Date().getFullYear();

  if (variant === "editorial") {
    return <EditorialFooter currentYear={currentYear} />;
  }

  return (
    <footer
      className={cn(
        "border-t-my-accent-green from-background to-muted/20 border-t py-6",
        variant === "blog" && "blog-footer",
      )}
    >
      <address className="motion-safe:animate-spring-right max-width-app flex w-full flex-row flex-wrap gap-4 not-italic">
        <div>
          <h3 className="text-my-accent-green font-heading text-xl font-semibold transition-transform lg:text-start">
            nabilfikrisp
          </h3>
          <p className="text-sm font-medium">Full Stack Developer</p>
          <p className="text-sm font-medium">
            <Link
              href={`mailto:${EMAIL}`}
              className="hover:underline"
            >
              {EMAIL}
            </Link>
          </p>
        </div>
        <ul className="mt-auto ml-auto flex justify-center gap-2 sm:justify-start">
          {Object.values(EXTERNAL_LINKS).map((link) => (
            <li
              key={link.href}
              className={cn(
                "h-8 w-8 transition-transform duration-500 motion-safe:hover:-rotate-12",
                "dark:bg-my-paragraph-secondary dark:rounded-lg dark:p-1",
              )}
            >
              <Link
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={link.imgSrc}
                  alt={link.imgAlt}
                  title={link.imgAlt}
                />
              </Link>
            </li>
          ))}
        </ul>
      </address>

      <div className="text-my-paragraph max-width-app mb-4 px-5 text-center text-sm">
        <Separator className="bg-muted-foreground my-4" />
        <p className="motion-safe:animate-spring-left">
          © <time dateTime={currentYear.toString()}>{currentYear}</time>{" "}
          nabilfikrisp. All rights reserved.
        </p>
        <p className="motion-safe:animate-spring-right flex items-center justify-center gap-1">
          Developed & Built with{" "}
          <HeartIcon
            size={16}
            className="text-red-500"
          />
        </p>
      </div>
    </footer>
  );
}

function EditorialFooter({ currentYear }: { currentYear: number }) {
  return (
    <footer
      id="contact"
      className="bg-my-footer text-my-footer-ink scroll-mt-20"
    >
      <div className="max-width-app pt-[clamp(18px,3.2vw,40px)] pb-[clamp(14px,2vw,26px)]">
        <div className="motion-safe:animate-spring-right flex flex-wrap items-end justify-between gap-3.5">
          <div>
            <h2 className="font-heading mb-3 text-[clamp(28px,4vw,49px)] leading-[1.01] font-[650] tracking-[-0.032em] text-inherit">
              Contact
            </h2>
            <p className="mb-[5px] text-[0.875rem] text-inherit">
              Full Stack Engineer
            </p>
            <address className="not-italic">
              <Link
                href={`mailto:${EMAIL}`}
                className="font-heading text-[clamp(22px,4.45vw,53px)] leading-[1.05] font-[620] tracking-[-0.028em] wrap-anywhere text-current underline-offset-[0.13em] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current"
              >
                {EMAIL}
              </Link>
            </address>
          </div>
          <ul className="flex gap-[15px] text-[0.875rem] font-bold">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-current underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="motion-safe:animate-spring-left mt-[clamp(14px,2.8vw,28px)] flex flex-wrap justify-between gap-2 border-t border-current pt-2.5 text-[0.75rem]">
          <p className="text-inherit">
            © <time dateTime={currentYear.toString()}>{currentYear}</time>{" "}
            nabilfikrisp. All rights reserved.
          </p>
          <Link
            href="#page-top"
            className="inline-flex min-h-11 items-center text-current underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current sm:min-h-0"
          >
            Back to top
          </Link>
        </div>
      </div>
    </footer>
  );
}
