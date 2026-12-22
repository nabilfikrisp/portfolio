# Review and merge

1. Start a dedicated branch from `development`. Inspect the working tree and staging area. Keep commits focused and preserve unrelated changes. Use Conventional Commits with a type, optional scope, and short subject, such as `feat(portfolio): separate education` or `fix(projects): animate featured selection`.
2. Run the [checks for the change](verification.md). Give the user the base and candidate commits, a focused diff, and commands to reproduce the checks. Include working before-and-after previews for site changes. For documentation alone, a file link and diff are sufficient.
3. Stop for explicit approval of the merge. Permission to implement, passing checks, or approval of an earlier merge does not authorize this one.
4. After approval, integrate into `development` first. Never merge a work branch directly into `main`. Obtain separate authorization before publishing or deploying.
