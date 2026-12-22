import { SKILLS } from "../skills/data";
import type { Project } from "./types";

const SKILL_NAMES: ReadonlyMap<string, string> = new Map(
  SKILLS.map((skill) => [skill.slug, skill.name]),
);

/** Human-readable stack line, in the order declared on the project. */
export function formatProjectStack(skills: Project["skills"]): string {
  const names: string[] = [];
  for (const slug of skills) {
    if (slug === "more") continue;
    const name = SKILL_NAMES.get(slug);
    if (name) names.push(name);
  }
  return names.join(", ");
}
