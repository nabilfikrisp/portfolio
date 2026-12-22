import { JsonLd } from "@/components/seo/json-ld";
import { AboutSection } from "@/features/portfolio/about/about-section";
import { ExperienceSection } from "@/features/portfolio/experience/experience-section";
import { HeroSection } from "@/features/portfolio/hero/hero-section";
import { ProjectsSection } from "@/features/portfolio/projects/projects-section";
import { SkillsSection } from "@/features/portfolio/skills/skills-section";
import { personSchema } from "@/features/portfolio/structured-data";

export default function Home() {
  return (
    <>
      <div className="space-y-8 py-8">
        <HeroSection className="motion-safe:animate-spring-left" />
        <AboutSection className="motion-safe:animate-spring-right" />
        <ExperienceSection className="motion-safe:animate-spring-left" />
        <SkillsSection className="motion-safe:animate-spring-right" />
        <ProjectsSection className="motion-safe:animate-spring-left" />
      </div>
      <JsonLd data={personSchema} />
    </>
  );
}
