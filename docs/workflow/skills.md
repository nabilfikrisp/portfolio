# Project skills

The checked-in snapshots cover design, component work, accessibility, and browser verification. Open the relevant `SKILL.md` before working on its task. Follow the project rules in [AGENTS.md](../../AGENTS.md).

| Task                                                                                    | Local entry point                                                                       |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Lead design discovery, critique, and redesign                                           | [Impeccable](../../.agents/skills/impeccable/SKILL.md)                                  |
| Develop typography, layout, and visual direction within the Impeccable brief            | [Frontend Design](../../.agents/skills/frontend-design/SKILL.md)                        |
| Discover, add, or adapt shadcn/ui primitives using the project's Radix APIs and aliases | [shadcn/ui](../../.agents/skills/shadcn/SKILL.md)                                       |
| Design shared React component APIs and compose primitives                               | [React composition patterns](../../.agents/skills/vercel-composition-patterns/SKILL.md) |
| Check Next.js performance and server and client boundaries                              | [React best practices](../../.agents/skills/vercel-react-best-practices/SKILL.md)       |
| Review accessibility, focus, motion, and interaction details                            | [Web Interface Guidelines](../../.agents/skills/web-design-guidelines/SKILL.md)         |
| Verify the rendered site and capture screenshots                                        | [Playwright CLI](../../.agents/skills/playwright-cli/SKILL.md)                          |

## Runtime requirements

- From the repository root, run `.agents/skills/impeccable/scripts/impeccable --version` to check the launcher. On Windows use `impeccable.cmd`. A first run may download and verify the pinned engine in a user cache.
- For shadcn/ui, run `pnpm dlx shadcn@latest info --json` to read the project's component configuration before editing primitives. Inspect the existing components and use the matching Radix examples. Use the [shadcn MCP tools](https://ui.shadcn.com/docs/mcp) for registry lookups when available.
- Browser work requires the Playwright CLI and a compatible browser on the machine. Check with `playwright-cli --version`.
- Frontend Design and the Vercel guides are readable directly from the checkout.

## Snapshot sources

| Skill                                         | Upstream source and revision                                                                                                                                                                                                                                                                                               | License                                                        |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Impeccable                                    | [pbakaus/impeccable](https://github.com/pbakaus/impeccable), skill 4.13.8, engine 0.1.42                                                                                                                                                                                                                                   | [Apache-2.0](../../.agents/licenses/impeccable.txt)            |
| Frontend Design                               | [Anthropic skills at `c82f95bc`](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design)                                                                                                                                                                                | [Apache-2.0](../../.agents/skills/frontend-design/LICENSE.txt) |
| shadcn/ui                                     | [shadcn-ui/ui at `b37b8de8`](https://github.com/shadcn-ui/ui/tree/b37b8de86abf8da35698ac8a0249118959330ed6/skills/shadcn)                                                                                                                                                                                                  | [MIT](../../.agents/licenses/shadcn.txt)                       |
| React composition patterns and best practices | [Vercel Agent Skills at `5a37a632`](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills), both version 1.0.0                                                                                                                                                                  | [MIT](../../.agents/licenses/vercel-react-best-practices.txt)  |
| Web Interface Guidelines                      | [Vercel Agent Skills at `5a37a632`](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/web-design-guidelines), skill 1.1.0 with [guidelines at `434b7f91`](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/command.md) | [MIT](../../.agents/licenses/web-interface-guidelines.txt)     |
| Playwright CLI                                | [Microsoft](https://github.com/microsoft/playwright-cli), tested with CLI 0.1.25                                                                                                                                                                                                                                           | [Apache-2.0](../../.agents/licenses/playwright-cli.txt)        |

## Updating a skill

Replace the full skill directory from a trusted source, preserve executable permissions, review the diff, and update the source and license entry. Keep binaries, caches, and user configuration outside Git. Run the [verification checks](verification.md) and compare the built CSS to ensure the skill examples stay outside the portfolio build.
