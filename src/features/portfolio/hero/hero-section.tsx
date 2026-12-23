import {
  EXTERNAL_LINKS,
  PROFILE_PICTURE_URL,
  RESUME_LINK,
} from "@/config/links";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface HeroSectionProps {
  className?: string;
}

export function HeroSection({ className }: HeroSectionProps) {
  return (
    <section
      id="header-section"
      className={cn("border-my-rule border-b pb-3", className)}
    >
      <h1 className="text-my-ink font-heading text-[clamp(34px,8.2vw,99px)] leading-[0.96] font-[695] tracking-[-0.04em] text-balance">
        Full Stack Engineer
      </h1>
      <p className="text-my-subtle mt-3 max-w-[59ch] text-[clamp(15px,1.5vw,20px)] leading-[1.45] text-pretty sm:mt-5">
        I work across business, design, and engineering to understand what needs
        to be built, why it matters, and how to make it work.
      </p>

      <div className="border-my-rule mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t pt-3 sm:mt-7 sm:pt-5">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={PROFILE_PICTURE_URL}
            alt="profile-picture"
            title="Profile Picture"
            width={96}
            height={96}
            className="aspect-square w-[clamp(48px,5vw,68px)] shrink-0 rounded-none rounded-ee-[clamp(12px,1.6vw,19px)] object-cover"
          />
          <div className="text-my-subtle min-w-0 text-[0.8125rem] leading-[1.4]">
            <p className="text-my-ink font-heading text-[clamp(16px,2vw,22px)] leading-[1.18] font-[680] tracking-tight">
              Muhammad Nabil Fikri Sudjarpadi Putra
            </p>
            <p className="mt-0.5 font-medium">nabilfikrisp</p>
            <p>South Jakarta, DKI Jakarta, Indonesia</p>
          </div>
        </div>

        <ul className="flex flex-wrap items-center gap-1.75">
          <li>
            <Link
              href={RESUME_LINK}
              prefetch={false}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-my-accent-green text-my-action-foreground focus-visible:outline-my-focus inline-flex min-h-12 items-center justify-center gap-2 rounded-none rounded-ee-xl px-4 font-[750] underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-3"
            >
              <img
                src="/assets/icons/resume.svg"
                alt="resume-icon"
                width={19}
                height={19}
              />
              Resume
            </Link>
          </li>
          {Object.values(EXTERNAL_LINKS).map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border-my-rule focus-visible:outline-my-focus inline-grid min-h-11 min-w-11 place-content-center rounded-none rounded-ee-xl border focus-visible:outline-3 focus-visible:outline-offset-3"
              >
                <img
                  src={link.imgSrc}
                  alt={link.imgAlt}
                  title={link.imgAlt}
                  width={18}
                  height={18}
                  className="brightness-0 dark:brightness-0 dark:invert"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
