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
  jobTitle: "Full Stack Developer",
  email: `mailto:${EMAIL}`,
  url: HOSTING_URL,
  sameAs: [EXTERNAL_LINKS.GITHUB.href, EXTERNAL_LINKS.LINKED_IN.href],
  description:
    "nabilfikrisp is a Full Stack Developer specializing in TypeScript, React, and Next.js, building modern, scalable web applications while continuously expanding full-stack expertise.",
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
