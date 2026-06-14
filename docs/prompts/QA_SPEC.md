# QA Specification

## Acceptance Criteria

### Build and Run
- [ ] `npm install` completes without errors
- [ ] `npm run build` completes without errors
- [ ] `npm run dev` starts successfully
- [ ] Home page loads at localhost:3000

### Content
- [ ] README.md is complete and informative
- [ ] Learning roadmap covers Stage 0-8
- [ ] At least 10 core concept pages exist
- [ ] At least 5 practice modules exist
- [ ] Framework comparison table exists
- [ ] Resource directory exists
- [ ] Research source map exists

### Code Quality
- [ ] `npm run lint` passes
- [ ] No TypeScript errors
- [ ] No console errors in browser

### Git
- [ ] At least 8 clear commits
- [ ] Conventional commit messages
- [ ] No node_modules committed
- [ ] No .env files committed
- [ ] No build artifacts committed
- [ ] Final git status is clean

### Admin
- [ ] Admin dashboard accessible
- [ ] Tutorial CRUD works
- [ ] Resource CRUD works
- [ ] Feedback submission works

### Documentation
- [ ] .env.example provided
- [ ] Background runtime instructions (nohup)
- [ ] Background runtime instructions (tmux)
- [ ] Stop service instructions
- [ ] Directory structure documented
- [ ] Tech stack documented

## Test Commands

```bash
# Install
npm install

# Lint
npm run lint

# Build
npm run build

# Dev server
npm run dev

# Check git
git status
git log --oneline -n 15

# Background run test
nohup npm run dev -- --host 0.0.0.0 > server.log 2>&1 &
sleep 5
curl -s http://localhost:3000 | head -20
kill $(lsof -t -i :3000)
```

## Final Report Format

```
🎉 PROJECT COMPLETED

📁 Project Path: Git_project/ai-agent-zero-to-one
🚀 How to Run: npm install && npm run dev
🧱 Tech Stack: Next.js + TypeScript + Tailwind + MDX + Prisma + SQLite
📚 Content: [list main content areas]
🧪 Checks: [list passed checks]
🖥️ Background: nohup / tmux commands
🗂️ Admin: /admin routes
🔎 Research: docs/research/ files
🔐 Env: .env.example
🌿 Git: commit count and status
⚠️ Limitations: [known issues]
➡️ Next: [recommended improvements]
```
