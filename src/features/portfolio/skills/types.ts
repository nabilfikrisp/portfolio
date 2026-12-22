export type SkillCategory =
  | "language"
  | "frontend"
  | "backend"
  | "database"
  | "testing"
  | "tool";

export interface Skill {
  slug: string;
  name: string;
  iconUrl: string;
  category: SkillCategory;
}

/** A labelled row of skills in the homepage index. */
export interface SkillGroup {
  category: SkillCategory;
  label: string;
  skillSlugs: readonly string[];
}
