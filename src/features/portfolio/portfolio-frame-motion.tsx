"use client";

import type { MouseEvent, ReactNode } from "react";

function slideFrame(event: MouseEvent<HTMLDivElement>) {
  if (
    event.defaultPrevented ||
    !(event.target instanceof Element) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const details = event.target.closest("summary")?.parentElement;
  if (!(details instanceof HTMLDetailsElement) || details.open) return;

  const group = event.currentTarget;
  const previous = group.querySelector<HTMLElement>(
    "article:has(> details[open]) > [data-portfolio-frame]",
  );
  const next = details.parentElement?.querySelector<HTMLElement>(
    "[data-portfolio-frame]",
  );
  if (!previous || !next || typeof next.animate !== "function") return;

  const before = previous.getBoundingClientRect();
  const previousTop = before.top - group.getBoundingClientRect().top;

  // Measure after the browser has toggled the details, relative to the list
  // so scroll anchoring does not affect the frame's starting position.
  requestAnimationFrame(() => {
    if (!details.open || !next.isConnected) return;

    for (const animation of next.getAnimations()) animation.cancel();
    const after = next.getBoundingClientRect();
    if (!after.height) return;

    const nextTop = after.top - group.getBoundingClientRect().top;
    next.animate(
      [
        {
          transform: `translateY(${previousTop - nextTop}px) scaleY(${before.height / after.height})`,
        },
        { transform: "none" },
      ],
      {
        duration: 260,
        easing: "cubic-bezier(0.2, 0, 0, 1)",
        fill: "backwards",
      },
    );
  });
}

export function PortfolioFrameMotion({ children }: { children: ReactNode }) {
  return (
    <div
      className="isolate"
      onClick={slideFrame}
    >
      {children}
    </div>
  );
}
