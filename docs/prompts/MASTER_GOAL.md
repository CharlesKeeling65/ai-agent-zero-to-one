# Master Goal Specification

This file is the **primary specification** for all subsequent `/goal` executions.

Claude Code **must read and comply with this file** before executing any milestone work. It continues execution until the `ACCEPTANCE_CHECKLIST.md` criteria are fully satisfied.

## Required Reads (Before Every /goal Run)

```
docs/project/PROJECT_BRIEF.md        — project mission and scope
docs/project/ARCHITECTURE.md         — tech stack and directory structure
docs/project/MILESTONES.md           — milestone sequence and deliverables
docs/prompts/IMPLEMENTATION_SPEC.md  — engineering requirements
docs/prompts/CONTENT_SPEC.md         — content and curriculum requirements
docs/prompts/QA_SPEC.md              — acceptance criteria and QA checks
```

## Execution Rules

1. **Read all spec files first** — do not guess or assume requirements.
2. **Continue from the current milestone** — check git log to determine progress.
3. **Execute continuously** — do not pause between milestones unless genuinely blocked.
4. **Commit at each milestone boundary** — use conventional commit messages.
5. **Never stop early** — only halt if a blocker cannot be resolved without user input.
6. **Verify before moving on** — run build/lint checks at milestone boundaries.
7. **Keep git clean** — no uncommitted files at milestone boundaries.

## Blocker Protocol

If a blocker is encountered:

1. Attempt 3 alternative approaches before reporting.
2. If all alternatives fail, document the blocker clearly.
3. Continue with non-blocked work while waiting for resolution.
4. Never discard completed work because of an unrelated blocker.

## Final Gate

The project is complete only when:

- All milestones (M0–M7) are delivered
- `npm run build` passes
- `git status` is clean
- The acceptance checklist in `QA_SPEC.md` is satisfied
- A final report is generated in the format specified in `QA_SPEC.md`
