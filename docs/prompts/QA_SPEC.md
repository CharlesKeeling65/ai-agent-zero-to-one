# QA and Runtime Specification

## Build Verification

All of the following must pass:

```bash
# 1. Install dependencies
npm install

# 2. Lint check
npm run lint

# 3. Production build
npm run build

# 4. Dev server startup
npm run dev
# Must start without errors, accessible at localhost:3000
```

## Runtime Verification

### Background Runtime — Option A: nohup

```bash
nohup npm run dev -- --host 0.0.0.0 > server.log 2>&1 &

# Verify startup
sleep 5
cat server.log

# Check process
lsof -i :3000

# Test response
curl -s http://localhost:3000 | head -20

# View logs
tail -f server.log

# Stop service
kill $(lsof -t -i :3000)
```

### Background Runtime — Option B: tmux

```bash
tmux new -s ai-agent
npm run dev -- --host 0.0.0.0

# Detach: Ctrl+B, D
# Reattach: tmux attach -t ai-agent
# Kill session: tmux kill-session -t ai-agent
```

### Production Build and Serve

```bash
npm run build
npm run start
```

## Page Accessibility Checks

Each page must load without errors:

| Page | URL | Check |
|------|-----|-------|
| Home | `/` | Renders hero and navigation |
| Roadmap | `/roadmap` | Shows 9 stages |
| Concepts | `/concepts` | Shows concept cards |
| Concept Detail | `/concepts/what-is-an-agent` | Shows content |
| Frameworks | `/frameworks` | Shows comparison table |
| Practice | `/practice` | Shows practice modules |
| Practice Detail | `/practice/chatbot` | Shows code |
| Resources | `/resources` | Shows resource list |
| Applications | `/applications` | Shows application areas |
| Research | `/research` | Shows research notes |
| Admin | `/admin` | Shows dashboard |
| Admin Tutorials | `/admin/tutorials` | Shows tutorial list |
| Admin Resources | `/admin/resources` | Shows resource list |
| Admin Tags | `/admin/tags` | Shows tag list |
| Admin Feedback | `/admin/feedback` | Shows feedback list |

## API Endpoint Checks

Each API must respond correctly:

```bash
# Tutorials
curl http://localhost:3000/api/tutorials
curl -X POST http://localhost:3000/api/tutorials \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","slug":"test","content":"Hello"}'

# Resources
curl http://localhost:3000/api/resources
curl -X POST http://localhost:3000/api/resources \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","url":"https://example.com","type":"tutorial"}'

# Tags
curl http://localhost:3000/api/tags

# Feedback
curl http://localhost:3000/api/feedback
curl -X POST http://localhost:3000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{"message":"Great site!"}'
```

## README Requirements

The final README must include:

1. **Project Overview** — What this project is
2. **Target Audience** — Who it's for
3. **Tech Stack** — Technologies used
4. **Features** — What's included
5. **Directory Structure** — File organization
6. **Local Setup** — How to install
7. **Environment Variables** — What to configure
8. **Database Setup** — How to initialize
9. **Development Server** — How to run locally
10. **Background Runtime** — nohup and tmux instructions
11. **Build and Deployment** — How to build for production
12. **Content Structure** — What content is included
13. **Practice Modules** — What exercises are available
14. **Admin System** — How to access and use admin
15. **Research Sources** — Where research data lives
16. **Git Workflow** — Commit conventions used
17. **Known Limitations** — Current limitations
18. **Future Roadmap** — Potential improvements

## Final Report Format

When all milestones are complete, output:

```
🎉 PROJECT COMPLETED

📁 Project Path: [path]
🚀 How to Run: [commands]
🧱 Tech Stack: [stack]
📚 Main Content Delivered: [summary]
🧪 Checks Performed: [list]
🖥️ Background Runtime: [commands]
🗂️ Admin System: [routes and features]
🔎 Research Files: [file list]
🔐 Environment Variables: [vars]
🌿 Git Summary: [commits and status]
⚠️ Known Limitations: [list]
➡️ Recommended Next Improvements: [list]
```
