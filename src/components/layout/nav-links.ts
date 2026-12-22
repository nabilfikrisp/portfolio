export interface NavLink {
  href: string;
  label: string;
}

/**
 * The approved homepage masthead links. In-page anchors match the section
 * ids; the blog index stays a same-origin route so preview deployments and
 * local builds reach their own copy instead of production.
 */
export const EDITORIAL_NAV_LINKS: ReadonlyArray<NavLink> = [
  { href: "#experience-section", label: "Experience" },
  { href: "#skills-section", label: "Skills" },
  { href: "#projects-section", label: "Projects" },
  { href: "/blogs", label: "Blog" },
];
