import { cn } from "@/lib/utils";
import { SKILLS, SKILL_GROUPS } from "./data";

interface SkillsSectionProps {
  className?: string;
}

const SKILL_NAMES: ReadonlyMap<string, string> = new Map(
  SKILLS.map((skill) => [skill.slug, skill.name]),
);

export function SkillsSection({ className }: SkillsSectionProps) {
  return (
    <section
      id="skills-section"
      aria-labelledby="skills-title"
      className={cn(
        "border-my-ink w-full scroll-mt-20 border-t pt-[11px]",
        className,
      )}
    >
      <h2
        id="skills-title"
        className="font-heading text-my-ink mb-3 text-[clamp(28px,4vw,49px)] leading-[1.01] font-[650] tracking-[-0.032em]"
      >
        Skills
      </h2>

      <dl className="skills-index m-0">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="skills-line border-my-rule grid grid-cols-1 gap-x-3 border-t py-[7px] text-[0.875rem] sm:grid-cols-[minmax(130px,0.29fr)_minmax(0,1fr)] sm:py-[9px] sm:text-base"
          >
            <dt className="text-my-ink font-[780]">{group.label}</dt>
            <dd className="text-my-ink m-0">
              <ul className="list-none p-0 leading-normal sm:leading-[1.5]">
                {group.skillSlugs.map((slug) => (
                  <li
                    key={slug}
                    className="inline after:text-my-subtle after:content-['_·_'] last:after:content-none"
                  >
                    {SKILL_NAMES.get(slug)}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
