import { cn } from "@/lib/utils";
import { SKILLS } from "./data";

interface SkillsSectionProps {
  className?: string;
}

export function SkillsSection({ className }: SkillsSectionProps) {
  return (
    <section
      id="skills-section"
      className={cn("border-my-ink w-full border-t-2 pt-3.5", className)}
    >
      <h2 className="font-heading text-my-ink mb-4 text-[clamp(25px,3.25vw,42px)] leading-[1.04] font-[570] tracking-[-0.035em]">
        Skills
      </h2>

      <ul className="flex flex-wrap gap-2">
        {SKILLS.map((skill) => (
          <li
            key={skill.slug}
            className="border-my-rule text-my-ink flex items-center gap-2 rounded-none rounded-ee-lg border px-3 py-2"
          >
            <img
              src={skill.iconUrl}
              alt={`${skill.name} icon`}
              title={skill.name}
              className="h-5 w-5 object-contain"
              width={20}
              height={20}
            />
            <span className="text-sm font-semibold">{skill.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
