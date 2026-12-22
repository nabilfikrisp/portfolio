# Project skills

The repository includes the three skill snapshots used during the revamp. Open the relevant `SKILL.md` before working on its task. Keep project rules and approval requirements in [AGENTS.md](../../AGENTS.md).

| Task                           | Local entry point                                                                 | Source                                                                                                                                       |
| ------------------------------ | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Design discovery and UI review | [Impeccable](../../.agents/skills/impeccable/SKILL.md)                            | [pbakaus/impeccable](https://github.com/pbakaus/impeccable), skill 4.13.8, engine 0.1.42                                                     |
| React and Next.js architecture | [React best practices](../../.agents/skills/vercel-react-best-practices/SKILL.md) | [Vercel](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/react-best-practices), skill 1.0.0 |
| Browser checks and screenshots | [Playwright CLI](../../.agents/skills/playwright-cli/SKILL.md)                    | [Microsoft](https://github.com/microsoft/playwright-cli), tested with CLI 0.1.25                                                             |

## Runtime requirements

- From the repository root, run `.agents/skills/impeccable/scripts/impeccable --version` to check the launcher. On Windows use `impeccable.cmd`. A first run may download and verify the pinned engine in a user cache.
- Browser work requires the Playwright CLI and a compatible browser on the machine. Check with `playwright-cli --version`.
- React best practices are readable directly from the checkout. No executable is required.

## Updating a skill

Replace the full skill directory from a trusted source, preserve executable permissions, review the diff, and update the version and [license notices](../../.agents/licenses/). Keep binaries, caches, and user configuration outside Git. Run the [verification checks](verification.md) and compare the built CSS so examples from the skills do not add utilities to the portfolio.
