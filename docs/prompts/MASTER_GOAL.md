# Master Goal — AI Agent Zero to One

## Final Objective

Build a complete, runnable, beginner-friendly tutorial website for learning AI Agent development from scratch. The site is **not** a link collection — it is a restructured learning platform with original tutorial content, runnable code examples, framework comparisons, and a lightweight admin system.

## Target Audience

Developers new to AI Agent development — engineers, students, and self-learners who want a structured path from zero to building real agents.

## Content Scope

1. **AI Agent History**: Traditional agents → RL agents → LLM agents → modern frameworks → coding agents → multi-agent systems.
2. **Learning Roadmap**: Stage 0 (Prerequisites) through Stage 8 (Real Applications), each with clear goals and prerequisites.
3. **Core Concepts**: At least 15 concept pages — Agent, Chatbot, Tool Use, Function Calling, Planning, Memory, Reflection, RAG, Agentic RAG, Multi-Agent, MCP, Context Engineering, Evaluation, Human-in-the-loop, Guardrails.
4. **Framework Ecosystem**: Side-by-side comparison of LangChain, LangGraph, LlamaIndex, CrewAI, AutoGen, OpenAI Agents SDK, Claude Code, Browser-use, OpenHands.
5. **Practice Modules**: At least 5 runnable Python examples — Chatbot, Tool Agent, ReAct Agent, RAG Agent, Multi-Agent Workflow.
6. **Resource Library**: Curated tutorials, videos, papers, courses, GitHub projects with difficulty and stage ratings.
7. **Application Areas**: Coding agents, research agents, browser agents, enterprise workflows, etc.
8. **Research Notes**: Source maps, methodology, and verification status.

## Technical Requirements

- **Stack**: Next.js + TypeScript + Tailwind CSS + Prisma + SQLite (fallback: VitePress/Docusaurus + JSON).
- **Pages**: Home, Roadmap, Concepts, Frameworks, Practice, Resources, Applications, Research, Admin.
- **Admin**: Tutorial/Resource/Tag/Feedback CRUD, simple dashboard.
- **API**: REST endpoints for all CRUD operations.
- **Database**: SQLite via Prisma (fallback: JSON file storage).
- **Build**: `npm install` and `npm run build` must pass.
- **Runtime**: Must support `nohup` and `tmux` background operation.

## Quality Requirements

- Content is tutorial-style, not just links.
- Each concept page includes: definition, why it matters, mental model, use cases, minimal example, misconceptions, further reading.
- Code examples are runnable with clear setup instructions.
- `.env.example` provided; no real API keys committed.
- `node_modules` and build artifacts not committed.
- Git history uses conventional commits.
- Final `git status` is clean.

## Acceptance Gate

The project is complete when `docs/prompts/ACCEPTANCE_CHECKLIST.md` criteria are all satisfied and `docs/prompts/QA_SPEC.md` checks all pass.
