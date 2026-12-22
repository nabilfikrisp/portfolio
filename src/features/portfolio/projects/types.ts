import type { SkillId } from "../skills/data";

export interface Project {
  id: string;
  title: string;
  skills: (SkillId | "more")[];
  description: string;
  imageUrl?: string;
  liveUrl?: string;
  sourceCodeUrl?: string;
  /** Optional date shown beside the project title. */
  subtitle?: string;
  /** Optional formal reference title, such as the thesis title. */
  titleNote?: string;
}
