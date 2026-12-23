"use client";

import { useEffect, useId, useRef } from "react";

interface SectionBounds {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

interface Harbor {
  x: number;
  y: number;
  edge: number;
  height: number;
}

interface ScrollStop {
  scroll: number;
  distance: number;
  harbor?: Harbor;
}

interface RouteLayout {
  path: string;
  stops: ScrollStop[];
  points: RoutePoint[];
  length: number;
  scale: number;
}

interface Point {
  x: number;
  y: number;
}

interface RoutePoint extends Point {
  distance: number;
}

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
const BOAT_RADIUS = 14;
const CROSSING_CLEARANCE = BOAT_RADIUS + 2;
const ROUTE_OFFSET = 31;
const SMALL_BOAT_SCALE = 0.42;

function measureSection(section: HTMLElement, origin: DOMRect): SectionBounds {
  const { left, right, top, bottom } = section.getBoundingClientRect();
  // Contact is full bleed. Its inner container has the same gutters as main.
  const padding =
    section.parentElement?.id === "contact" ? getComputedStyle(section) : null;

  return {
    left: left - origin.left + (padding ? parseFloat(padding.paddingLeft) : 0),
    right:
      right - origin.left - (padding ? parseFloat(padding.paddingRight) : 0),
    top: top - origin.top,
    bottom: bottom - origin.top,
  };
}

function cubicPoint(
  from: Point,
  first: Point,
  second: Point,
  to: Point,
  t: number,
): Point {
  const start = (1 - t) ** 3;
  const innerStart = 3 * (1 - t) ** 2 * t;
  const innerEnd = 3 * (1 - t) * t ** 2;
  const end = t ** 3;
  return {
    x: start * from.x + innerStart * first.x + innerEnd * second.x + end * to.x,
    y: start * from.y + innerStart * first.y + innerEnd * second.y + end * to.y,
  };
}

function buildRoute(
  sections: SectionBounds[],
  width: number,
  maxScroll: number,
): RouteLayout | null {
  if (sections.length < 2 || maxScroll <= 0) return null;

  const left = Math.min(...sections.map((section) => section.left));
  const right = Math.max(...sections.map((section) => section.right));
  const rightGutter = width - right;
  const crossing =
    left >= 48 &&
    rightGutter >= 48 &&
    sections.every(
      (section, index) =>
        index === 0 ||
        section.top - sections[index - 1].bottom > 2 * CROSSING_CLEARANCE,
    );
  const smallGutter = Math.max(left, rightGutter);
  if (!crossing && smallGutter < 2 * (BOAT_RADIUS * SMALL_BOAT_SCALE + 1.5)) {
    return null;
  }

  const harbors = sections.map((section, index): Harbor => {
    const onRight = crossing ? index % 2 === 0 : rightGutter >= left;
    const edge = onRight ? right : left;
    const gutter = onRight ? rightGutter : left;
    const offset = crossing ? ROUTE_OFFSET : Math.min(gutter / 2, BOAT_RADIUS);
    return {
      x: edge + (onRight ? offset : -offset),
      y: (section.top + section.bottom) / 2,
      edge: onRight ? section.right : section.left,
      height: section.bottom - section.top,
    };
  });

  const firstY = harbors[0].y;
  const lastY = harbors[harbors.length - 1].y;
  // Spread the trip between the first and last docks. The boat's screen
  // position moves gradually between those two anchors as the page scrolls.
  const scrollPerPixel = maxScroll / (lastY - firstY);
  const scrollAt = (y: number) => (y - firstY) * scrollPerPixel;
  const stops: ScrollStop[] = [];
  const commands = [`M ${harbors[0].x} ${harbors[0].y}`];
  const points: RoutePoint[] = [{ x: harbors[0].x, y: firstY, distance: 0 }];
  let distance = 0;

  function append(point: Point) {
    const previous = points[points.length - 1];
    distance += Math.hypot(point.x - previous.x, point.y - previous.y);
    points.push({ ...point, distance });
  }

  function vertical(x: number, y: number) {
    commands.push(`V ${y}`);
    append({ x, y });
  }

  function curve(first: Point, second: Point, to: Point, subdivisions: number) {
    const from = points[points.length - 1];
    commands.push(
      `C ${first.x} ${first.y} ${second.x} ${second.y} ${to.x} ${to.y}`,
    );
    // Derive the path and its arc-length cache from the same control points.
    for (let index = 1; index <= subdivisions; index++) {
      append(cubicPoint(from, first, second, to, index / subdivisions));
    }
  }

  for (const [index, harbor] of harbors.entries()) {
    const previous = harbors[index - 1];
    if (previous && crossing) {
      const start = sections[index - 1].bottom + 1;
      const end = sections[index].top - 1;
      const center = (start + end) / 2;
      const halfScroll = Math.min(
        105,
        (center - previous.y) * scrollPerPixel * 0.42,
        (harbor.y - center) * scrollPerPixel * 0.42,
      );
      const centerScroll = scrollAt(center);
      // The bends stay in the margins. Only the middle curve crosses the
      // content column, where the gap clears the full turning radius.
      const direction = Math.sign(harbor.x - previous.x);
      const bend = (ROUTE_OFFSET - CROSSING_CLEARANCE) * direction;
      const acrossStart = start + CROSSING_CLEARANCE - 1;
      const acrossEnd = end - CROSSING_CLEARANCE + 1;
      const acrossWidth = harbor.x - previous.x - 2 * bend;
      vertical(previous.x, start);
      stops.push({ distance, scroll: centerScroll - halfScroll });
      curve(
        { x: previous.x, y: acrossStart },
        { x: previous.x, y: acrossStart },
        { x: previous.x + bend, y: acrossStart },
        24,
      );
      curve(
        { x: previous.x + bend + acrossWidth * 0.24, y: acrossStart },
        { x: harbor.x - bend - acrossWidth * 0.24, y: acrossEnd },
        { x: harbor.x - bend, y: acrossEnd },
        48,
      );
      curve(
        { x: harbor.x, y: acrossEnd },
        { x: harbor.x, y: acrossEnd },
        { x: harbor.x, y: end },
        24,
      );
      stops.push({ distance, scroll: centerScroll + halfScroll });
    }
    if (previous) vertical(harbor.x, harbor.y);
    stops.push({ harbor, distance, scroll: scrollAt(harbor.y) });
  }

  return {
    path: commands.join(" "),
    stops,
    points,
    length: distance,
    scale: crossing ? 1 : SMALL_BOAT_SCALE,
  };
}

function pointAt(points: RoutePoint[], distance: number): Point {
  let left = 0;
  let right = points.length - 1;
  while (right - left > 1) {
    const middle = Math.floor((left + right) / 2);
    if (points[middle].distance < distance) left = middle;
    else right = middle;
  }
  const before = points[left];
  const after = points[right];
  const fraction = Math.max(
    0,
    Math.min(
      1,
      (distance - before.distance) / (after.distance - before.distance),
    ),
  );
  return {
    x: before.x + (after.x - before.x) * fraction,
    y: before.y + (after.y - before.y) * fraction,
  };
}

function sailingDistance(stops: ScrollStop[], scroll: number): number {
  const next = stops.findIndex(
    (stop, index) => index > 0 && scroll <= stop.scroll,
  );
  if (next < 0) return stops[stops.length - 1].distance;
  const from = stops[next - 1];
  const to = stops[next];
  const span = to.scroll - from.scroll;
  const pause = Math.min(30, span * 0.16);
  const start = from.scroll + (from.harbor ? pause : 0);
  const end = to.scroll - (to.harbor ? pause : 0);
  const progress = Math.max(0, Math.min(1, (scroll - start) / (end - start)));
  // Ease near docks only. The middle of a crossing tracks the scroll directly.
  const eased =
    progress + 0.25 * progress * (1 - progress) * (2 * progress - 1);
  const fraction = from.harbor || to.harbor ? eased : progress;
  return from.distance + (to.distance - from.distance) * fraction;
}

function drawPiers(
  layer: SVGGElement,
  stops: ScrollStop[],
  pierId: string,
  scale: number,
) {
  const docks = stops.flatMap(({ harbor, distance }) => {
    if (!harbor) return [];
    const { edge, x, y, height } = harbor;
    const toward = Math.sign(edge - x);
    const deck = document.createElementNS(SVG_NAMESPACE, "use");
    const deckStart = x + toward * 8 * scale;
    const deckEnd = edge - toward * 2;
    deck.setAttribute("href", `#${pierId}`);
    deck.setAttribute("data-harbor-pier", "");
    deck.setAttribute(
      "transform",
      `translate(${deckStart} ${y}) scale(${deckEnd - deckStart} ${scale})`,
    );

    const highlight = document.createElementNS(SVG_NAMESPACE, "path");
    const halfHeight = Math.min(35, height * 0.2);
    highlight.setAttribute(
      "d",
      `M ${deckEnd} ${y - halfHeight} v ${2 * halfHeight}`,
    );
    highlight.setAttribute("stroke", "var(--my-accent-green)");
    highlight.setAttribute("stroke-width", scale === 1 ? "2" : "1");
    highlight.setAttribute("stroke-linecap", "round");
    highlight.setAttribute("opacity", "0");
    deck.setAttribute("opacity", "0.65");
    return [{ deck, highlight, distance, proximity: 0 }];
  });
  layer.replaceChildren(
    ...docks.flatMap(({ deck, highlight }) => [highlight, deck]),
  );
  return docks;
}

/** Decorative overlay for the homepage's direct sections and Contact footer. */
export function HarborRoute() {
  const routeId = useId();
  const pierId = useId();
  const overlayRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const wakeRef = useRef<SVGUseElement>(null);
  const boatRef = useRef<SVGGElement>(null);
  const piersRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const shell = overlay?.parentElement;
    const path = pathRef.current;
    const wake = wakeRef.current;
    const boat = boatRef.current;
    const piers = piersRef.current;
    if (!overlay || !shell || !path || !wake || !boat || !piers) return;

    const sections = Array.from(
      shell.querySelectorAll<HTMLElement>(
        "#portfolio-sections > section, #contact > :first-child",
      ),
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let needsLayout = true;
    let previousScroll = window.scrollY;
    let direction = 1;
    let route: RouteLayout | null = null;
    let harborStops: ScrollStop[] = [];
    let docks: ReturnType<typeof drawPiers> = [];
    let wakeLength = 0;

    const update = () => {
      frame = 0;
      if (needsLayout) {
        needsLayout = false;
        const origin = shell.getBoundingClientRect();
        const scrolling = document.documentElement;
        const layout = buildRoute(
          sections.map((section) => measureSection(section, origin)),
          origin.width,
          scrolling.scrollHeight - scrolling.clientHeight,
        );
        if (!layout) {
          overlay.setAttribute("visibility", "hidden");
          route = null;
          return;
        }
        path.setAttribute("d", layout.path);
        wakeLength = path.getTotalLength();
        route = layout;
        harborStops = layout.stops.filter((stop) => stop.harbor);
        docks = drawPiers(piers, harborStops, pierId, layout.scale);
        overlay.setAttribute("visibility", "visible");
      }
      if (!route) return;

      const scroll = window.scrollY;
      if (scroll !== previousScroll)
        direction = Math.sign(scroll - previousScroll);
      previousScroll = scroll;
      const { length, stops, points, scale } = route;
      const distance = reducedMotion.matches
        ? harborStops.reduce((nearest, stop) =>
            Math.abs(stop.scroll - scroll) < Math.abs(nearest.scroll - scroll)
              ? stop
              : nearest,
          ).distance
        : sailingDistance(stops, scroll);
      const position = pointAt(points, distance);
      const before = pointAt(points, distance - 4);
      const after = pointAt(points, distance + 4);
      const heading =
        (Math.atan2(after.y - before.y, after.x - before.x) * 180) / Math.PI;
      const rotation = heading + (direction > 0 ? 90 : -90);
      boat.setAttribute(
        "transform",
        `translate(${position.x} ${position.y}) rotate(${rotation}) scale(${scale})`,
      );
      wake.setAttribute(
        "stroke-dasharray",
        `${(wakeLength * distance) / length} ${wakeLength}`,
      );
      wake.setAttribute("opacity", distance > 0 ? "1" : "0");
      for (const dock of docks) {
        const proximity = Math.max(
          0,
          1 - Math.abs(distance - dock.distance) / (20 * scale),
        );
        if (proximity === dock.proximity) continue;
        dock.proximity = proximity;
        dock.deck.setAttribute("opacity", String(0.65 + 0.35 * proximity));
        dock.highlight.setAttribute("opacity", String(0.65 * proximity));
      }
    };

    function queueFrame() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function rebuild() {
      needsLayout = true;
      queueFrame();
    }

    const observer = new ResizeObserver(rebuild);
    observer.observe(shell);
    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", queueFrame, { passive: true });
    window.addEventListener("resize", rebuild);
    document.fonts.addEventListener("loadingdone", rebuild);
    reducedMotion.addEventListener("change", queueFrame);
    rebuild();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", queueFrame);
      window.removeEventListener("resize", rebuild);
      document.fonts.removeEventListener("loadingdone", rebuild);
      reducedMotion.removeEventListener("change", queueFrame);
      window.cancelAnimationFrame(frame);
    };
  }, [pierId]);

  return (
    <svg
      ref={overlayRef}
      data-harbor-route
      aria-hidden="true"
      focusable="false"
      visibility="hidden"
      className="pointer-events-none absolute inset-0 z-10 block h-full w-full overflow-hidden"
    >
      <defs>
        <path
          id={routeId}
          ref={pathRef}
          fill="none"
        />
        <g id={pierId}>
          <polygon
            points="0,-4 1,-4 0.7,1"
            fill="var(--my-accent-green)"
          />
          <polygon
            points="1,-4 1,4 0.7,1"
            fill="var(--my-feature)"
          />
          <polygon
            points="0,-4 0.7,1 0,2"
            fill="var(--my-work-rule)"
          />
          <polygon
            points="0,2 0.7,1 1,4"
            fill="var(--my-ink)"
          />
        </g>
      </defs>
      <use
        href={`#${routeId}`}
        stroke="var(--my-work-rule)"
        strokeWidth="1"
        strokeDasharray="3 6"
        opacity="0.66"
      />
      <use
        ref={wakeRef}
        href={`#${routeId}`}
        stroke="color-mix(in srgb, var(--my-accent-green) 78%, var(--my-work-rule))"
        strokeWidth="1.65"
        opacity="0"
      />
      <g ref={piersRef} />
      <g
        ref={boatRef}
        data-harbor-boat
      >
        <polygon
          points="0,-14 -9,3 -6,11"
          fill="var(--my-ink)"
        />
        <polygon
          points="0,-14 0,11 -6,11"
          fill="var(--my-accent-green)"
        />
        <polygon
          points="0,-14 9,3 6,11"
          fill="var(--my-work-rule)"
        />
        <polygon
          points="0,-14 6,11 0,11"
          fill="var(--my-feature)"
        />
        <polygon
          points="0,-9 -4,4 0,2"
          fill="var(--my-surface)"
        />
        <polygon
          points="0,-9 4,4 0,2"
          fill="var(--my-ink)"
        />
        <polygon
          points="-6,11 0,8 6,11"
          fill="var(--my-ink)"
        />
      </g>
    </svg>
  );
}
