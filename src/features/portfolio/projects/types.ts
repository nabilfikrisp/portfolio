import type { SkillId } from "../skills/data";

export interface Project {
  id: string;
  title: string;
  skills: (SkillId | "more")[];
  description: string;
  imageUrl?: string;
  liveUrl?: string;
  sourceCodeUrl?: string;
}
