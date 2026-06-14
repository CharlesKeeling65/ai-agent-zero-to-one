# Claude Code Project Instructions

This repository is `ai-agent-zero-to-one`, an AI Agent zero-to-one learning website.

When running `/goal`, follow these rules:

1. Read `docs/prompts/MASTER_GOAL.md`, `EXECUTION_PROTOCOL.md`, `IMPLEMENTATION_SPEC.md`, `CONTENT_SPEC.md`, `RESEARCH_SPEC.md`, `ADMIN_SPEC.md`, `QA_SPEC.md`, and `ACCEPTANCE_CHECKLIST.md` before implementation.
2. Continue working until the acceptance checklist is satisfied.
3. Do not stop after planning. Plan, implement, test, commit, and continue.
4. Do not ask for confirmation unless there is a true blocker:
   - missing API key;
   - dependency installation impossible;
   - filesystem permission error;
   - destructive operation requiring user approval;
   - external service login required.
5. For normal uncertainty, make a reasonable engineering decision and record it in README or docs.
6. Commit after every meaningful milestone using Conventional Commits.
7. Never commit `node_modules`, `.next`, logs, `.env`, or real secrets.
8. Prefer a working MVP over an unfinished perfect system.
9. If Web Search is unavailable, mark research entries as `Needs verification` and continue.
10. At the end, run:
   - `npm install`
   - `npm run build`
   - `git status`
   - `git log --oneline -n 15`
11. Final output must include project path, run command, build result, background runtime command, completed content, admin functions, research files, commit summary, known limitations, and next improvements.