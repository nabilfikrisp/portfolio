import { JsonLd } from "@/components/seo/json-ld";
import { siteMetadata } from "@/config/site";
import { AboutSection } from "@/features/portfolio/about/about-section";
import { CaseStudySection } from "@/features/portfolio/case-studies/case-study-section";
import { CredentialsSection } from "@/features/portfolio/credentials/credentials-section";
import { EducationSection } from "@/features/portfolio/experience/education-section";
import { ExperienceSection } from "@/features/portfolio/experience/experience-section";
import { HeroSection } from "@/features/portfolio/hero/hero-section";
import { ProjectsSection } from "@/features/portfolio/projects/projects-section";
import { SkillsSection } from "@/features/portfolio/skills/skills-section";
import { personSchema } from "@/features/portfolio/structured-data";
import type { Metadata } from "next";

const title = "nabilfikrisp - Full Stack Engineer";
const description =
  "Nabil Fikri is a Full Stack Engineer building banking APIs and WebViews. Explore his résumé and projects, including toeps.id, which reached 22,000+ users.";

/**
 * The homepage overrides the shared title and description. Repeating the
 * baseline Open Graph and Twitter objects keeps their nested fields, which
 * Next replaces wholesale once a page defines them.
 */
export const metadata: Metadata = {
  title,
  description,
  openGraph: { ...siteMetadata.openGraph, title, description },
  twitter: { ...siteMetadata.twitter, title, description },
};

export default function Home() {
  return (
    <>
      <div
        id="portfolio-sections"
        className="max-width-app flex w-full flex-col gap-10 py-6 sm:py-10"
      >
        <HeroSection />
        <ExperienceSection />
        <EducationSection />
        <CaseStudySection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CredentialsSection />
      </div>
      <JsonLd data={personSchema} />
    </>
  );
}
