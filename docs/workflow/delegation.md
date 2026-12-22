# Delegation

Include this guide in worker briefs. Read it alongside the [portfolio rules](../../AGENTS.md) and the guides relevant to the task.

- DeepSeek Flash on Pi has a 100k context window in this setup. Give each worker one focused outcome, the affected paths, the constraints, and the checks that matter.
- Point to files and line ranges. Read targeted excerpts and cap command output. Keep full lockfiles, generated files, embedded base64 assets, and long logs out of the worker context. Use a rendered preview or a short design brief for mockups.
- Keep the handoff short. Record what changed, the checks that ran, and any blocker. After compaction, resume from the working diff and those notes.
- Check the behavior that changed. Reuse passing results for unaffected areas and avoid repeating full builds or unrelated suites during review.
- Use [Conventional Commits](review-and-merge.md) and get approval before merging.
