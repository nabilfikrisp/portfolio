import { Separator } from "@/components/ui/separator";
import { EMAIL, EXTERNAL_LINKS } from "@/config/links";
import { cn } from "@/lib/utils";
import { HeartIcon } from "lucide-react";
import Link from "next/link";

interface FooterProps {
  /** `editorial` renders the approved homepage footer; other routes keep the baseline footer. */
  variant?: "baseline" | "editorial";
}

export function Footer({ variant = "baseline" }: FooterProps) {
  const currentYear = new Date().getFullYear();

  if (variant === "editorial") {
    return <EditorialFooter currentYear={currentYear} />;
  }

  return (
    <footer className="border-t-my-accent-green from-background to-muted/20 border-t py-6">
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
    <footer className="border-my-ink bg-my-shell overflow-x-clip border-t-2 py-6">
      <address className="motion-safe:animate-spring-right max-width-app text-my-ink flex w-full flex-row flex-wrap gap-4 not-italic">
        <div>
          <h3 className="text-my-ink font-heading text-xl font-semibold tracking-[-0.03em] lg:text-start">
            nabilfikrisp
          </h3>
          <p className="text-my-ink text-sm font-medium">Full Stack Engineer</p>
          <p className="text-my-ink text-sm font-medium">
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
                "border-my-rule h-11 w-11 rounded-full border transition-transform duration-500 motion-safe:hover:-rotate-12",
                "inline-grid place-content-center",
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
                  width={18}
                  height={18}
                  className="brightness-0 dark:invert"
                />
              </Link>
            </li>
          ))}
        </ul>
      </address>

      <div className="text-my-subtle max-width-app mb-4 px-5 text-center text-sm">
        <Separator className="bg-my-rule my-4" />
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
