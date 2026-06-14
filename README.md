# AI Agent Zero to One

> A structured learning platform for AI Agent development — from zero to building real agents.

## Overview

This project is a comprehensive tutorial website designed for developers who want to learn AI Agent development from scratch. It's not just a link collection — it's a restructured learning system with:

- **Learning Roadmap**: 9-stage progression from prerequisites to real applications
- **Core Concepts**: 15+ concept pages with definitions, examples, and mental models
- **Hands-on Practice**: 5 runnable code modules from chatbot to multi-agent workflow
- **Framework Comparison**: Side-by-side comparison of major AI Agent frameworks
- **Resource Library**: Curated tutorials, videos, papers, and GitHub projects
- **Admin System**: Lightweight CMS for managing content and feedback

## Tech Stack

- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS
- **Content**: MDX for tutorial authoring
- **Database**: Prisma + SQLite
- **Validation**: Zod

## Quick Start

```bash
# Install dependencies
npm install

# Set up database
npx prisma db push

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Directory Structure

```
ai-agent-zero-to-one/
├── docs/                    # Project documentation
│   ├── project/            # Architecture and planning
│   ├── prompts/            # Development specifications
│   └── research/           # Research notes and sources
├── content/                # Tutorial content (MDX)
│   ├── roadmap/            # Learning roadmap
│   ├── concepts/           # Core concept tutorials
│   ├── frameworks/         # Framework guides
│   ├── practice/           # Practice module guides
│   ├── resources/          # Resource listings
│   └── applications/       # Application area guides
├── examples/               # Runnable code examples
│   ├── chatbot/            # Practice 1
│   ├── tool-agent/         # Practice 2
│   ├── react-agent/        # Practice 3
│   ├── rag-agent/          # Practice 4
│   └── multi-agent-workflow/ # Practice 5
├── src/                    # Next.js source code
│   ├── app/                # App Router pages
│   ├── components/         # UI components
│   └── lib/                # Utilities
├── prisma/                 # Database schema
├── scripts/                # Utility scripts
├── .env.example            # Environment template
├── package.json
├── tailwind.config.ts
└── next.config.mjs
```

## Development

### Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

### Database

```bash
npx prisma db push        # Create/update database
npx prisma studio         # Open database browser
```

### Build

```bash
npm run build             # Production build
npm run start             # Start production server
```

### Background Runtime

```bash
# Option A: nohup
nohup npm run dev -- --host 0.0.0.0 > server.log 2>&1 &
tail -f server.log        # View logs
lsof -i :3000             # Check process
kill <PID>                # Stop service

# Option B: tmux
tmux new -s ai-agent
npm run dev -- --host 0.0.0.0
# Ctrl+B, D to detach
tmux attach -t ai-agent   # Reattach
```

## Content Structure

### Learning Roadmap
- Stage 0: Prerequisites
- Stage 1: LLM and Agent Basics
- Stage 2: Tool Use and Function Calling
- Stage 3: ReAct and Planning
- Stage 4: Memory and Reflection
- Stage 5: RAG Agent
- Stage 6: Multi-Agent Workflow
- Stage 7: Agent Engineering and Deployment
- Stage 8: Real Applications and Evaluation

### Core Concepts
15+ pages covering: Agent, Chatbot, Tool Use, Function Calling, Planning, Memory, Reflection, RAG, Agentic RAG, Multi-Agent, MCP, Context Engineering, Evaluation, Human-in-the-loop, Guardrails

### Practice Modules
1. Minimal LLM Chatbot
2. Tool-using Agent
3. ReAct Agent
4. RAG Agent
5. Multi-Agent Workflow

## Admin System

Access the admin dashboard at `/admin`:

- `/admin/tutorials` — Manage tutorial content
- `/admin/resources` — Manage learning resources
- `/admin/tags` — Manage categories and tags
- `/admin/feedback` — Review user feedback

## License

MIT
