"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { NavLink } from "./nav-links";

/**
 * Native `<details>` disclosure, so the compact menu opens and closes without
 * JavaScript. This adapter adds what a native disclosure does not offer:
 * closing after following a link or clicking outside, and Escape returning
 * focus to the summary.
 */
interface CompactNavProps {
  links: ReadonlyArray<NavLink>;
  activeHref?: string;
}

export function CompactNav({ links, activeHref }: CompactNavProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;

    function close(restoreFocus: boolean) {
      if (!details || !details.open) return;
      details.open = false;
      if (restoreFocus) {
        details.querySelector<HTMLElement>("summary")?.focus();
      }
    }

    function onClick(event: MouseEvent) {
      if (!details) return;
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("a")) {
        close(false);
      } else if (!details.contains(target)) {
        close(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && details?.open) {
        event.stopPropagation();
        close(true);
      }
    }

    document.addEventListener("click", onClick);
    details.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      details.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <details
      ref={detailsRef}
      className="compact-nav group relative min-[620px]:hidden"
    >
      <summary className="focus-visible:outline-my-focus text-my-ink group-open:bg-my-accent-green group-open:text-my-action-foreground flex min-h-11 cursor-pointer list-none items-center rounded-none rounded-ee-[11px] px-2.25 text-[0.875rem] font-bold focus-visible:outline-3 focus-visible:outline-offset-3 [&::-webkit-details-marker]:hidden">
        Menu
      </summary>
      <div className="bg-my-surface border-my-rule absolute inset-e-0 top-[calc(100%+5px)] z-20 min-w-38 rounded-none border px-2.5 py-0.75">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={link.href === activeHref ? "location" : undefined}
            className="text-my-ink focus-visible:outline-my-focus flex min-h-11 items-center text-[0.875rem] font-bold underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 aria-[current=location]:underline"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </details>
  );
}
