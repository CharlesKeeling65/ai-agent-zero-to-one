# AI Agent Zero to One

> A structured, beginner-friendly learning platform for AI Agent development — from zero to building real agents.

## Project Overview

AI Agent Zero to One is a comprehensive tutorial website for developers who want to learn AI Agent development from scratch. It is **not** a link collection — it is a restructured learning platform with original tutorial content, runnable code examples, framework comparisons, and a lightweight admin system.

## Target Audience

- Developers new to AI Agent development
- Engineers transitioning from traditional software to AI-powered applications
- Students and self-learners exploring the AI Agent ecosystem
- Anyone who wants a structured path from zero to building real agents

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | Prisma + SQLite (dev) / PostgreSQL (prod) |
| Validation | Zod |
| Search | Fuse.js + SQLite full-text |
| Content | MDX (gray-matter) |

## Features

### V1 Features (Current)
- **Database-driven Frontend**: Concepts, practices, frameworks, applications, and roadmap data served from Prisma/SQLite with seed data
- **Admin Authentication**: Password-protected admin dashboard with session cookies (`/admin/login`)
- **MDX Support**: Rich tutorial content with headings, lists, tables, blockquotes, code blocks
- **Site Search**: Fast local search across all content types (concepts, practices, resources, frameworks, applications)
- **Playground MVP**: Code editor with 3 built-in templates (chatbot, tool agent, RAG agent), copy code and run locally
- **Progress Tracking**: localStorage-based learning progress — mark tutorials complete, see completion stats on roadmap/practice pages
- **Chinese Support (MVP)**: `/zh` route with translated home, roadmap, concepts, frameworks, practice, and resources pages
- **Agent Development Timeline**: Interactive timeline of AI Agent evolution from 2022-2026 with 22 key milestones
- **Deployment Docs**: Complete guide for Vercel, Railway, Supabase, Neon, and SQLite vs PostgreSQL

### Core Features
- **Learning Roadmap**: 9-stage progression from prerequisites to real applications
- **Core Concepts**: 22 concept pages (15 original + 7 new 2025-2026 frontier concepts) with definitions, examples, mental models, and further reading
- **Framework Comparison**: Side-by-side comparison of 9 major AI Agent frameworks
- **Practice Modules**: 5 runnable Python examples from chatbot to multi-agent workflow
- **Resource Library**: 41 curated tutorials, videos (YouTube + Bilibili), papers, blog posts, and GitHub projects
- **Application Areas**: 8 domain-specific agent application guides
- **Research Notes**: Source maps, methodology, and verification status
- **Admin System**: Tutorial/Resource/Tag/Feedback CRUD with dashboard
- **Feedback Collection**: User feedback submission and review

## Directory Structure

```
ai-agent-zero-to-one/
├── docs/                    # Project documentation
│   ├── project/            # Architecture, milestones, brief
│   ├── prompts/            # Execution specifications
│   └── research/           # Source maps, comparisons, resources
├── content/                # Tutorial content (planned for MDX)
├── examples/               # Runnable Python code examples
│   ├── chatbot/            # Practice 1: Minimal LLM Chatbot
│   ├── tool-agent/         # Practice 2: Tool-using Agent
│   ├── react-agent/        # Practice 3: ReAct Agent
│   ├── rag-agent/          # Practice 4: RAG Agent
│   └── multi-agent-workflow/ # Practice 5: Multi-Agent Workflow
├── src/                    # Next.js source code
│   ├── app/                # App Router pages and API routes
│   │   ├── page.tsx        # Home page
│   │   ├── roadmap/        # Learning roadmap
│   │   ├── concepts/       # Concept pages (15 pages)
│   │   ├── frameworks/     # Framework comparison
│   │   ├── practice/       # Practice modules
│   │   ├── resources/      # Resource directory
│   │   ├── applications/   # Application areas
│   │   ├── research/       # Research notes
│   │   ├── admin/          # Admin dashboard
│   │   └── api/            # REST API endpoints
│   └── lib/                # Utilities (Prisma client)
├── prisma/                 # Database schema
├── public/                 # Static assets
├── .env.example            # Environment template
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## Local Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd ai-agent-zero-to-one

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Set up database
npx prisma db push

# Seed database with initial data
npm run db:seed

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Admin Login

1. Navigate to `/admin/login`
2. Enter the admin password (default: `admin123` for development)
3. Change `ADMIN_PASSWORD` in `.env` for production

## Environment Variables

```env
# .env.example
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
ADMIN_PASSWORD="change-me-in-production"
ADMIN_SESSION_SECRET="change-this-to-a-random-string"
```

No API keys are required for the website itself. Python examples in `examples/` may require an OpenAI API key — see each example's README.

## Database Setup

```bash
npx prisma db push        # Create/update SQLite database
npm run db:seed            # Seed with initial data (concepts, frameworks, etc.)
npm run db:studio          # Open database browser (optional)
```

The database is stored at `prisma/dev.db` and is excluded from git.

### Seed Data

The seed script populates:
- 15 core concepts with summaries and metadata
- 5 practice modules
- 9 framework comparisons
- 8 application areas
- 9 roadmap stages
- 8 curated resources
- 45 search index entries

## Development Server

```bash
npm run dev              # Start development server on port 3000
```

## Background Runtime

### Option A: nohup

```bash
# Start in background
nohup npm run dev -- --host 0.0.0.0 > server.log 2>&1 &

# Verify startup (wait 5 seconds)
sleep 5
cat server.log

# Check if running
lsof -i :3000

# Test response
curl -s http://localhost:3000 | head -20

# View logs
tail -f server.log

# Stop service
kill $(lsof -t -i :3000)
```

### Option B: tmux

```bash
# Create session
tmux new -s ai-agent

# Start server
npm run dev -- --host 0.0.0.0

# Detach: Ctrl+B, then D
# Reattach: tmux attach -t ai-agent
# Kill session: tmux kill-session -t ai-agent
```

### Production Build and Serve

```bash
npm run build            # Build for production
npm run start            # Start production server
```

## Build and Deployment

```bash
npm install              # Install dependencies
npx prisma db push       # Initialize database
npm run build            # Production build
npm run start            # Production server (port 3000)
```

## Content Structure

### Learning Roadmap (9 Stages)

| Stage | Title | Topics |
|-------|-------|--------|
| 0 | Prerequisites | Python, APIs, CLI basics |
| 1 | LLM & Agent Basics | Tokens, context window, what is an agent |
| 2 | Tool Use & Function Calling | Defining tools, function calling flow |
| 3 | ReAct & Planning | Thought/Action/Observation, CoT reasoning |
| 4 | Memory & Reflection | Short/long-term memory, self-correction |
| 5 | RAG Agent | Document loading, chunking, embeddings, vector search |
| 6 | Multi-Agent Workflow | Architectures, role-based agents, coordination |
| 7 | Engineering & Deployment | Evaluation, guardrails, human-in-the-loop |
| 8 | Real Applications | Coding agents, research agents, browser agents |

### Core Concepts (22 Pages)

Each concept includes: Definition, Why It Matters, Mental Model, Use Cases, Code Example, Common Misunderstandings, Further Reading.

**Stage 1 — Foundations:**
1. What is an AI Agent (Beginner)
2. Agent vs Chatbot (Beginner)

**Stage 2 — Tools:**
3. Tool Use (Beginner)
4. Function Calling (Beginner)
5. Structured Output (Beginner)

**Stage 3 — Reasoning:**
6. Planning (Intermediate)

**Stage 4 — Learning:**
7. Memory (Intermediate)
8. Reflection (Intermediate)

**Stage 5 — Knowledge:**
9. RAG (Intermediate)
10. Agentic RAG (Intermediate)

**Stage 6 — Collaboration:**
11. Multi-Agent Systems (Advanced)
12. MCP — Model Context Protocol (Advanced)

**Stage 7 — Engineering:**
13. Context Engineering (Advanced)
14. Evaluation (Advanced)
15. Human-in-the-loop (Intermediate)
16. Guardrails (Intermediate)
17. Agentic Workflow (Advanced)
18. Prompt Caching (Intermediate)

**Stage 8 — Frontier (2025-2026):**
19. A2A — Agent-to-Agent Protocol (Advanced)
20. Computer Use (Advanced)
21. Vibe Coding (Intermediate)
22. Agent Ops (Advanced)

### Framework Comparison (9 Frameworks)

LangChain, LangGraph, LlamaIndex, CrewAI, AutoGen, OpenAI Agents SDK, Claude Code, Browser-use, OpenHands

### Practice Modules (5 Modules)

| # | Module | Stage | Difficulty |
|---|--------|-------|------------|
| 1 | Minimal LLM Chatbot | 1 | Beginner |
| 2 | Tool-using Agent | 2 | Beginner |
| 3 | ReAct Agent | 3 | Intermediate |
| 4 | RAG Agent | 5 | Intermediate |
| 5 | Multi-Agent Workflow | 6 | Advanced |

### Application Areas (8 Areas)

Coding Agent, Research Agent, Data Analysis Agent, Browser Agent, Personal Assistant, Enterprise Workflow, Customer Support, Document Processing

## Practice Modules

Each practice module in `examples/` includes:

- **Learning Goals** — What you will learn
- **Prerequisites** — Required knowledge and setup
- **File Structure** — Files in the example directory
- **Setup** — How to install and configure
- **Full Code** — Complete, runnable Python code
- **Run Command** — Exact command to execute
- **Expected Output** — What you should see
- **Common Errors** — Troubleshooting guide
- **Next Extensions** — How to extend the exercise

```bash
# Run a practice module
cd examples/chatbot
pip install openai
export OPENAI_API_KEY="your-key-here"
python main.py
```

## Admin System

Access the admin dashboard at `/admin` (requires authentication):

| Route | Feature |
|-------|---------|
| `/admin/login` | Admin login page |
| `/admin` | Dashboard with counts |
| `/admin/tutorials` | Tutorial list with CRUD |
| `/admin/tutorials/new` | Tutorial creation form |
| `/admin/resources` | Resource list with CRUD |
| `/admin/resources/new` | Resource creation form |
| `/admin/tags` | Tag management |
| `/admin/feedback` | Feedback review |

Authentication uses middleware + session cookies. Set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` in `.env`.

### API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/tutorials` | List tutorials |
| POST | `/api/tutorials` | Create tutorial |
| PUT | `/api/tutorials/[id]` | Update tutorial |
| DELETE | `/api/tutorials/[id]` | Delete tutorial |
| GET | `/api/resources` | List resources |
| POST | `/api/resources` | Create resource |
| PUT | `/api/resources/[id]` | Update resource |
| DELETE | `/api/resources/[id]` | Delete resource |
| GET | `/api/tags` | List tags |
| POST | `/api/tags` | Create tag |
| GET | `/api/feedback` | List feedback |
| POST | `/api/feedback` | Submit feedback |

## Research Sources

Research data lives in `docs/research/`:

- `source-map.md` — Master index of all sources (35+ entries)
- `framework-comparison.md` — Detailed framework comparison (9 frameworks)
- `tutorial-resources.md` — Curated tutorials (20+ entries)
- `video-resources.md` — Video courses and talks (15+ entries)
- `papers-and-surveys.md` — Academic papers (18 entries)
- `github-projects.md` — Open source projects (25+ entries)

## Git Workflow

This project uses [Conventional Commits](https://www.conventionalcommits.org/):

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

## New in V1

### Search
- `/search` page with real-time search across all content types
- Results show title, type, difficulty, and summary
- API endpoint: `GET /api/search?q=<query>`

### Playground
- `/playground` page with code editor and 3 built-in templates
- Templates: Minimal Chatbot, Tool-using Agent, RAG Agent
- Copy code button and run-locally instructions

### Progress Tracking
- localStorage-based — no server, no account required
- Mark concepts/practices as completed
- Progress bars on concepts and practice pages
- Roadmap shows completion status
- **Note**: This is local-only MVP — progress is per-browser

### Chinese Support
- `/zh` route with translated pages
- Covers: home, roadmap, concepts, frameworks, practice, resources
- Switch between English/Chinese via nav links
- Core concept titles and summaries translated

### MDX Content
- 3 example MDX tutorials in `content/concepts/`
- Supports: headings, lists, tables, blockquotes, code blocks, bold/italic, links
- Custom MDXRenderer component for server-side rendering

### Deployment
- See `docs/deployment.md` for full guide
- Vercel, Railway, Supabase, Neon PostgreSQL options
- SQLite (dev) vs PostgreSQL (prod) comparison

## Known Limitations

- Progress tracking is localStorage-only (per-browser, no sync)
- Chinese coverage is MVP-level (key pages only)
- MDX content rendering is custom (not full MDX spec)
- SQLite database is local-only (switch to PostgreSQL for production)
- Python examples require separate OpenAI API key setup
- Some research URLs may need verification
- No dark mode support
- No user accounts or multi-device sync
- Playground is view/edit only (no remote execution)

## Future Roadmap

- [ ] Full MDX pipeline with `@next/mdx` and remark/rehype plugins
- [ ] User accounts with server-side progress sync
- [ ] Full Chinese translation of all content
- [ ] Dark mode support
- [ ] Deploy to Vercel/Railway with PostgreSQL
- [ ] Interactive code playground with remote execution
- [ ] Community features (comments, discussions)
- [ ] Advanced search with fuzzy matching (Fuse.js)
- [ ] Content versioning and changelog
- [ ] RSS feed for new tutorials

## License

MIT
