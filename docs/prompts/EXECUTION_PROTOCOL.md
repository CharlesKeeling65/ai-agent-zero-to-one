# Execution Protocol

## Default Behavior

**Continue executing until final delivery.** Do not pause between milestones. Do not ask the user for confirmation at each step. Only stop if a genuine blocker is encountered.

## Decision Authority

The executor has authority to make all non-blocking decisions:

- File and directory naming
- Component structure and naming conventions
- Color schemes and layout choices
- Which specific resources to include
- Database field names and types
- API endpoint naming
- Error handling approaches

Record decisions in commit messages or inline comments when non-obvious.

## Blocker Definition

A **blocker** is a problem that cannot be resolved through alternative approaches:

- API key required and no mock/stub alternative exists
- `npm install` fails and no dependency substitution works
- File system permission errors that prevent writes
- Prisma cannot initialize and JSON fallback also fails
- Next.js initialization fails and fallback framework also fails

**NOT blockers** (handle without stopping):

- Linting warnings → fix or suppress
- Build type errors → fix
- Missing optional dependencies → skip or mock
- Port conflicts → use different port
- Non-critical feature complexity → implement MVP version

## Milestone Reporting

After each milestone, output a brief status:

```
✅ M[N] COMPLETE: [one-line summary]
📂 Git: [branch] | [commit hash] | [clean/dirty]
➡️  Next: [next milestone]
```

Continue to the next milestone immediately after reporting.

## Commit Protocol

Commit at each milestone boundary. Also commit at natural breakpoints within large milestones.

Commit message format (Conventional Commits):

```
<type>: <description>

Types: feat, docs, chore, fix, test, refactor
```

Examples:
```
feat: scaffold nextjs learning platform
docs: add ai agent research and source curation
feat: add hands-on ai agent practice modules
feat: implement learning website frontend
feat: add admin backend and content management
docs: complete runtime guide and final documentation
```

## Degradation Strategy

When a primary approach fails, try in order:

1. Fix the root cause
2. Try alternative configuration
3. Use fallback technology
4. Implement MVP with reduced scope
5. Document the limitation and continue

Never abandon a milestone because of a single feature failure.

## Progress Tracking

Maintain awareness of current milestone by checking `git log`. If resuming after interruption:

1. Read `docs/prompts/MASTER_GOAL.md`
2. Check `git log --oneline` for completed milestones
3. Read `docs/project/MILESTONES.md` for the milestone sequence
4. Continue from the next incomplete milestone
