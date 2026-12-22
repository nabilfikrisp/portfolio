export type SkillCategory =
  "language" | "frontend" | "backend" | "database" | "testing" | "tool";

export interface Skill {
  slug: string;
  name: string;
  iconUrl: string;
  category: SkillCategory;
}
