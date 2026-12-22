import type { Skill, SkillGroup } from "./types";

export const SKILLS = [
  {
    slug: "typescript",
    name: "TypeScript",
    iconUrl: "/assets/icons/skills/typescript.svg",
    category: "language",
  },
  {
    slug: "javascript",
    name: "JavaScript",
    iconUrl: "/assets/icons/skills/javascript.svg",
    category: "language",
  },
  {
    // One Python entry covers the language and the frameworks used with it.
    slug: "python",
    name: "Python (Flask, PyTorch)",
    iconUrl: "/assets/icons/skills/python.svg",
    category: "language",
  },
  {
    slug: "react",
    name: "React",
    iconUrl: "/assets/icons/skills/react.svg",
    category: "frontend",
  },
  {
    slug: "nextjs",
    name: "Next.js",
    iconUrl: "/assets/icons/skills/nextjs.svg",
    category: "frontend",
  },
  {
    slug: "tailwindcss",
    name: "Tailwind CSS",
    iconUrl: "/assets/icons/skills/tailwindcss.svg",
    category: "frontend",
  },
  {
    slug: "tanstack-query",
    name: "TanStack Query",
    iconUrl: "/assets/icons/skills/tanstack.svg",
    category: "frontend",
  },
  {
    slug: "expressjs",
    name: "Express.js",
    iconUrl: "/assets/icons/skills/expressjs.svg",
    category: "backend",
  },
  {
    slug: "nestjs",
    name: "NestJS",
    iconUrl: "/assets/icons/skills/nestjs.svg",
    category: "backend",
  },
  {
    slug: "gin",
    name: "Gin",
    iconUrl: "/assets/icons/skills/more.svg",
    category: "backend",
  },
  {
    slug: "postgresql",
    name: "PostgreSQL",
    iconUrl: "/assets/icons/skills/postgresql.svg",
    category: "database",
  },
  {
    slug: "mysql",
    name: "MySQL",
    iconUrl: "/assets/icons/skills/more.svg",
    category: "database",
  },
  {
    slug: "prisma",
    name: "Prisma",
    iconUrl: "/assets/icons/skills/prisma.svg",
    category: "database",
  },
  {
    slug: "mongodb",
    name: "MongoDB",
    iconUrl: "/assets/icons/skills/mongodb.svg",
    category: "database",
  },
  {
    slug: "jest",
    name: "Jest",
    iconUrl: "/assets/icons/skills/jest.svg",
    category: "testing",
  },
  {
    slug: "cypress",
    name: "Cypress",
    iconUrl: "/assets/icons/skills/cypress.svg",
    category: "testing",
  },
  {
    slug: "playwright",
    name: "Playwright",
    iconUrl: "/assets/icons/skills/playwright.svg",
    category: "testing",
  },
  {
    slug: "vitest",
    name: "Vitest",
    iconUrl: "/assets/icons/skills/vitest.svg",
    category: "testing",
  },
  {
    slug: "git",
    name: "Git",
    iconUrl: "/assets/icons/skills/git.svg",
    category: "tool",
  },
  {
    slug: "figma",
    name: "Figma",
    iconUrl: "/assets/icons/skills/figma.svg",
    category: "tool",
  },
  {
    slug: "zustand",
    name: "Zustand",
    iconUrl: "/assets/icons/skills/more.svg",
    category: "frontend",
  },
  {
    slug: "redux",
    name: "Redux",
    iconUrl: "/assets/icons/skills/redux.svg",
    category: "frontend",
  },
  {
    slug: "rest-api",
    name: "REST API",
    iconUrl: "/assets/icons/skills/more.svg",
    category: "backend",
  },
  {
    slug: "graphql",
    name: "GraphQL",
    iconUrl: "/assets/icons/skills/more.svg",
    category: "backend",
  },
  {
    slug: "go",
    name: "Go",
    iconUrl: "/assets/icons/skills/more.svg",
    category: "language",
  },
  {
    slug: "php",
    name: "PHP (Laravel)",
    iconUrl: "/assets/icons/skills/more.svg",
    category: "language",
  },
  {
    slug: "docker",
    name: "Docker",
    iconUrl: "/assets/icons/skills/more.svg",
    category: "tool",
  },
  {
    slug: "ci-cd",
    name: "CI/CD",
    iconUrl: "/assets/icons/skills/more.svg",
    category: "tool",
  },
  {
    slug: "nosql",
    name: "NoSQL",
    iconUrl: "/assets/icons/skills/more.svg",
    category: "database",
  },
] as const satisfies readonly Skill[];

export type SkillId = (typeof SKILLS)[number]["slug"];

/**
 * The homepage Skills index groups every skill into the approved category
 * rows. Order inside a row matches the approved mockup; every slug in
 * `SKILLS` is listed exactly once.
 */
export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    category: "language",
    label: "Languages",
    skillSlugs: ["typescript", "javascript", "go", "php", "python"],
  },
  {
    category: "frontend",
    label: "Frontend",
    skillSlugs: [
      "react",
      "nextjs",
      "tailwindcss",
      "tanstack-query",
      "zustand",
      "redux",
    ],
  },
  {
    category: "backend",
    label: "Backend",
    skillSlugs: ["expressjs", "nestjs", "gin", "rest-api", "graphql"],
  },
  {
    category: "database",
    label: "Databases",
    skillSlugs: ["postgresql", "mysql", "prisma", "mongodb", "nosql"],
  },
  {
    category: "testing",
    label: "Testing",
    skillSlugs: ["jest", "cypress", "playwright", "vitest"],
  },
  {
    category: "tool",
    label: "Tools & delivery",
    skillSlugs: ["docker", "git", "figma", "ci-cd"],
  },
];
