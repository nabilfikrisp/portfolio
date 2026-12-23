# Delegation

Include this guide in worker briefs. Read it alongside the [portfolio rules](../../AGENTS.md) and the guides relevant to the task.

- DeepSeek Flash on Pi has a 100k context window in this setup. Give each worker one focused outcome, the affected paths, the constraints, and the checks that matter.
- Point to files and line ranges. Read targeted excerpts and cap command output. Keep full lockfiles, generated files, embedded base64 assets, and long logs out of the worker context. Give workers a short written brief for mockups.
- Assign one owner for the [final checks](verification.md#review-before-the-final-checks). Collect review findings and fix them together before the final build. Reuse passing results while their inputs still match.
- Keep the handoff short. Record the candidate commit or diff, what changed, the commands and results, and any blocker. Share only relevant failure excerpts. After compaction, resume from the working diff and those notes.
- Use [Conventional Commits](review-and-merge.md) and get approval before merging.

## Image review

- DeepSeek Flash on Pi cannot view images in this setup. Keep images, screenshots, and encoded image data out of every agent's context, including the orchestrator's, to save tokens.
- Use text-based checks for verification, such as DOM and accessibility output, computed styles, layout bounds, and functional tests.
- When the user needs a visual preview, capture or render it and show it directly to them. The user checks the appearance and gives visual approval.

## Pi project trust

Trust is local to the Pi agent config. Set it up when T3 reports that Pi skipped the project's settings, extensions, skills, prompts, MCP servers, or system prompt files.

1. Open a terminal in the portfolio worktree. Run the Pi binary configured in T3 with the same `PI_CODING_AGENT_DIR` and `--agent-dir` override, if set.
2. Choose **Trust** for the current portfolio folder at startup. If Pi is already open, run `/trust` and choose the portfolio folder.
3. Start a fresh Pi thread in T3 from the same worktree so it loads the trusted project resources. Verify that startup lists the repository skills as project resources.

In T3 launch arguments, `--approve` trusts project files for every run that uses those arguments. Use folder-specific trust to keep approval scoped to this checkout. The `--no-approve` flag skips project-local resources and suppresses the notice.
