# Orchestrator

The orchestrator owns the result. It translates the user's request into a focused [worker brief](delegation.md), coordinates implementation, and verifies the combined changes before presenting them for review.

- Record the intended behavior, approved design, and constraints before assigning work. Give workers clear file ownership. Run independent tasks in parallel and sequence changes that share files, builds, or generated output.
- Give the worker the relevant guides and the smallest set of source excerpts needed. Carry user corrections into active briefs promptly and keep one current source of truth for decisions.
- Review the actual diff and run checks for the affected behavior. Reuse relevant passing checks and run an integrated check when separate changes interact. Report what passed and any gaps.
- Keep the roadmap current. Present the review diff and preview, use Conventional Commits, and get explicit approval before merging to development. Follow the [review and merge guide](review-and-merge.md) for release boundaries.
