"use client";

import { useEffect, useId, useRef } from "react";
import "./homepage-background.css";

const curveReference = "/assets/editorial-curve.svg#curve";
const tileSize = 1000;
const tailLength = 97;
const tipLength = 33;
const glowPadding = 12;
const shineHeight = tailLength + tipLength + glowPadding * 2;

export function HomepageBackground() {
  const layerRef = useRef<HTMLDivElement>(null);
  const cycleRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<SVGGElement>(null);
  const id = useId();
  const tilesId = `${id}-tiles`;
  const trailId = `${id}-trail`;
  const tipId = `${id}-tip`;
  const trailMaskId = `${id}-trail-mask`;
  const tipMaskId = `${id}-tip-mask`;
  const blurId = `${id}-blur`;

  useEffect(() => {
    const layer = layerRef.current;
    const cycle = cycleRef.current;
    const shine = shineRef.current;
    const tiles = tilesRef.current;
    if (!layer || !cycle || !shine || !tiles) return;

    const root = document.documentElement;
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let frame: number | undefined;
    let width = 0;
    let cycleHeight = 0;
    let layerTop = 0;
    let viewportHeight = 0;
    let scrollRange = 0;

    const paint = () => {
      frame = undefined;
      if (!cycleHeight) return;

      const scrollY = Math.max(0, Math.min(window.scrollY, scrollRange));
      const progress = scrollY / Math.max(1, scrollRange);
      const initialPosition = Math.min(0.228, 0.151 + width / 10000);
      const center =
        scrollY -
        layerTop +
        viewportHeight * (initialPosition + 0.42 * progress);
      const top = center - tailLength - glowPadding;
      const phase = ((top % cycleHeight) + cycleHeight) % cycleHeight;

      // Two copies cover the moving window even where consecutive tiles meet.
      tiles.setAttribute(
        "transform",
        `translate(0 ${-phase}) scale(${width / tileSize} ${cycleHeight / tileSize})`,
      );
      shine.style.transform = `translateY(${top}px)`;
      shine.style.visibility = "visible";
    };

    const schedulePaint = () => {
      frame ??= window.requestAnimationFrame(paint);
    };

    const measure = () => {
      const bounds = layer.getBoundingClientRect();
      width = bounds.width;
      layerTop = bounds.top + window.scrollY;
      cycleHeight = cycle.getBoundingClientRect().height;
      viewportHeight = root.clientHeight;
      scrollRange = Math.max(0, root.scrollHeight - viewportHeight);
      schedulePaint();
    };

    const observer = new ResizeObserver(measure);

    const detach = () => {
      window.removeEventListener("scroll", schedulePaint);
      window.removeEventListener("resize", measure);
      observer.disconnect();
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      frame = undefined;
    };

    const updateMotion = () => {
      if (motionPreference.matches) {
        detach();
        return;
      }
      observer.observe(layer);
      observer.observe(cycle);
      window.addEventListener("scroll", schedulePaint, { passive: true });
      window.addEventListener("resize", measure);
      measure();
    };

    motionPreference.addEventListener("change", updateMotion);
    updateMotion();

    return () => {
      detach();
      motionPreference.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      className="homepage-background"
      aria-hidden="true"
    >
      <div
        ref={cycleRef}
        className="homepage-curve-cycle"
      />
      <div
        ref={shineRef}
        className="homepage-curve-shine"
      >
        <svg
          width="100%"
          height={shineHeight}
          focusable="false"
        >
          <defs>
            <g
              id={tilesId}
              ref={tilesRef}
            >
              <use href={curveReference} />
              <use
                href={curveReference}
                y={tileSize}
              />
            </g>
            <linearGradient
              id={trailId}
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1={glowPadding}
              y2={shineHeight - glowPadding}
            >
              <stop
                offset="0"
                stopOpacity="0"
              />
              <stop
                offset=".44"
                stopOpacity=".26"
              />
              <stop
                offset=".68"
                stopOpacity=".75"
              />
              <stop
                offset=".78"
                stopOpacity="1"
              />
              <stop
                offset=".87"
                stopOpacity=".55"
              />
              <stop
                offset="1"
                stopOpacity="0"
              />
            </linearGradient>
            <linearGradient
              id={tipId}
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1={glowPadding}
              y2={shineHeight - glowPadding}
            >
              <stop
                offset=".60"
                stopOpacity="0"
              />
              <stop
                offset=".77"
                stopOpacity="1"
              />
              <stop
                offset=".90"
                stopOpacity="0"
              />
            </linearGradient>
            <mask
              id={trailMaskId}
              style={{ maskType: "alpha" }}
            >
              <rect
                width="100%"
                height={shineHeight}
                fill={`url(#${trailId})`}
              />
            </mask>
            <mask
              id={tipMaskId}
              style={{ maskType: "alpha" }}
            >
              <rect
                width="100%"
                height={shineHeight}
                fill={`url(#${tipId})`}
              />
            </mask>
            <filter
              id={blurId}
              filterUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="100%"
              height={shineHeight}
            >
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>
          <g
            mask={`url(#${trailMaskId})`}
            stroke="var(--shine-body)"
          >
            <g filter={`url(#${blurId})`}>
              <use
                href={`#${tilesId}`}
                strokeWidth="10"
                opacity=".63"
              />
            </g>
            <use
              href={`#${tilesId}`}
              strokeWidth="2.7"
            />
          </g>
          <g
            mask={`url(#${tipMaskId})`}
            stroke="var(--shine-tip)"
          >
            <use
              href={`#${tilesId}`}
              strokeWidth="2.7"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
