import {
  EMAIL,
  EXTERNAL_LINKS,
  HOSTING_URL,
  PROFILE_PICTURE_URL,
} from "@/config/links";

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "nabilfikrisp",
  mainEntityOfPage: HOSTING_URL,
  alternateName: [
    "Nabil Fikri",
    "micanskuy",
    "Muhammad Nabil Fikri Sudjarpadi Putra",
    "Muhammad Nabil Fikri",
  ],
  jobTitle: "Full Stack Engineer",
  email: `mailto:${EMAIL}`,
  url: HOSTING_URL,
  sameAs: [EXTERNAL_LINKS.GITHUB.href, EXTERNAL_LINKS.LINKED_IN.href],
  description:
    "Nabil Fikri is a Full Stack Engineer building banking APIs and WebViews. He built toeps.id, which reached 22,000+ users.",
  image: `${HOSTING_URL}${PROFILE_PICTURE_URL}`,
  knowsAbout: [
    "TypeScript",
    "React",
    "Next.js",
    "Express.js",
    "NestJS",
    "Frontend Development",
    "Full Stack Development",
  ],
};
