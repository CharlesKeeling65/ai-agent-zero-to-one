# Acceptance Checklist

Every item must be checked before the project is considered complete.

## Repository

- [ ] Project located at `Git_project/ai-agent-zero-to-one`
- [ ] `git init` executed
- [ ] `.gitignore` excludes node_modules, .next, .env, .DS_Store, *.log
- [ ] No `node_modules` committed
- [ ] No `.env` files with real keys committed
- [ ] No build artifacts committed

## Git History

- [ ] At least 8 clear commits
- [ ] Conventional commit messages (feat, docs, chore, fix, test)
- [ ] Final `git status` is clean (no uncommitted files)

## Build and Run

- [ ] `npm install` completes without errors
- [ ] `npm run build` completes without errors
- [ ] `npm run dev` starts successfully
- [ ] Home page loads at localhost:3000

## Frontend Pages

- [ ] Home page (`/`) renders with hero and navigation
- [ ] Roadmap page (`/roadmap`) shows 9 stages
- [ ] Concepts index (`/concepts`) shows concept cards
- [ ] At least 10 concept detail pages have content
- [ ] Frameworks page (`/frameworks`) shows comparison table
- [ ] Practice index (`/practice`) shows practice modules
- [ ] At least 5 practice detail pages have code
- [ ] Resources page (`/resources`) shows resource listings
- [ ] Applications page (`/applications`) shows application areas
- [ ] Research page (`/research`) shows research notes

## Content Quality

- [ ] Learning roadmap covers Stage 0 through Stage 8
- [ ] Each concept page has: definition, why it matters, mental model, use cases, example, misconceptions, further reading
- [ ] Each practice module has: goals, prerequisites, setup, code, run command, expected output
- [ ] Framework comparison table has at least 8 entries
- [ ] Resource library has at least 15 entries
- [ ] AI Agent history is covered

## Code Examples

- [ ] At least 5 Python example files in `examples/`
- [ ] Each example has comments explaining what it does
- [ ] `.env.example` is provided
- [ ] No real API keys in committed code

## Admin System

- [ ] Admin dashboard (`/admin`) is accessible
- [ ] Tutorial list page works
- [ ] Tutorial creation form works
- [ ] Resource list page works
- [ ] Resource creation form works
- [ ] Tag management works
- [ ] Feedback page shows submitted feedback
- [ ] API endpoints respond correctly

## Database

- [ ] Prisma schema is defined
- [ ] Database can be created with `npx prisma db push`
- [ ] API routes read/write to database successfully

## Documentation

- [ ] `README.md` is complete with setup, run, and usage instructions
- [ ] `docs/project/PROJECT_BRIEF.md` exists
- [ ] `docs/project/ARCHITECTURE.md` exists
- [ ] `docs/project/MILESTONES.md` exists
- [ ] Research files exist in `docs/research/`

## Runtime

- [ ] Background runtime instructions provided (nohup)
- [ ] Background runtime instructions provided (tmux)
- [ ] Stop/kill instructions provided

## Final Verification

```bash
cd /home/wangyb/Git_project/ai-agent-zero-to-one
git status              # Must be clean
git log --oneline -n 10 # Must show 8+ commits
npm run build           # Must pass
```

## Sign-off

When all items above are checked, output the final report in the format specified in `QA_SPEC.md`.
