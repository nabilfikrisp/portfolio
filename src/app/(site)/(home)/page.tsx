import { JsonLd } from "@/components/seo/json-ld";
import { AboutSection } from "@/features/portfolio/about/about-section";
import { CaseStudySection } from "@/features/portfolio/case-studies/case-study-section";
import { CredentialsSection } from "@/features/portfolio/credentials/credentials-section";
import { EducationSection } from "@/features/portfolio/experience/education-section";
import { ExperienceSection } from "@/features/portfolio/experience/experience-section";
import { HeroSection } from "@/features/portfolio/hero/hero-section";
import { ProjectsSection } from "@/features/portfolio/projects/projects-section";
import { SkillsSection } from "@/features/portfolio/skills/skills-section";
import { personSchema } from "@/features/portfolio/structured-data";

export default function Home() {
  return (
    <>
      <div className="max-width-app flex w-full flex-col gap-10 py-6 sm:py-10">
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
