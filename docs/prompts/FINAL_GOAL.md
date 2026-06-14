# Final Goal — Execute Full Delivery

```
/goal You are building an AI Agent tutorial website at /home/wangyb/Git_project/ai-agent-zero-to-one.

STEP 1 — READ ALL SPECS:
Read these files before doing anything:
- docs/prompts/MASTER_GOAL.md
- docs/prompts/EXECUTION_PROTOCOL.md
- docs/prompts/IMPLEMENTATION_SPEC.md
- docs/prompts/CONTENT_SPEC.md
- docs/prompts/RESEARCH_SPEC.md
- docs/prompts/ADMIN_SPEC.md
- docs/prompts/QA_SPEC.md
- docs/prompts/ACCEPTANCE_CHECKLIST.md

STEP 2 — CHECK PROGRESS:
Run `git log --oneline` to see what milestones are already done. Check which files exist. Determine the next incomplete milestone.

STEP 3 — EXECUTE CONTINUOUSLY:
From the current milestone, execute all remaining milestones without stopping:
- M1: Scaffold Next.js project if not done (npm install, prisma, tailwind, base layout)
- M2: Research — create docs/research/*.md with source maps, framework comparison, resources
- M3: Content — build all pages: roadmap, concepts (15+ pages), frameworks, practice, resources, applications, research
- M4: Code examples — create 5 Python examples in examples/
- M5: Frontend — implement all pages with proper styling, navigation, responsive layout
- M6: Admin — implement /admin with tutorial/resource/tag/feedback CRUD, API routes, Prisma schema
- M7: QA — run npm install, npm run build, npm run lint, verify all pages, update README with full documentation

STEP 4 — COMMIT AT EACH MILESTONE:
Use conventional commits: feat:, docs:, chore:, fix:, test:

STEP 5 — FINAL VERIFICATION:
- Run `npm run build` — must pass
- Run `git status` — must be clean
- Verify all items in ACCEPTANCE_CHECKLIST.md
- Output the final report from QA_SPEC.md

RULES:
- Do not stop between milestones unless genuinely blocked
- Do not ask for user confirmation at each step
- Make reasonable decisions for naming, layout, colors
- If a dependency fails, try alternatives or implement MVP
- If web search is unavailable, use built-in knowledge and mark for verification
- Keep git clean at each milestone boundary
```
