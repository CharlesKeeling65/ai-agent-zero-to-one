# Implementation Specification

## Tech Stack

- Next.js 14+ with App Router
- TypeScript
- Tailwind CSS
- MDX via @next/mdx
- Prisma with SQLite
- Zod for validation

## Pages to Implement

### Public Pages
1. **Home** (`/`) - Hero, learning path overview, featured content
2. **Roadmap** (`/roadmap`) - Interactive timeline of learning stages
3. **Concepts Index** (`/concepts`) - Grid of concept cards
4. **Concept Detail** (`/concepts/[slug]`) - Full concept tutorial
5. **Frameworks** (`/frameworks`) - Comparison table and guides
6. **Practice Index** (`/practice`) - Practice module cards
7. **Practice Detail** (`/practice/[slug]`) - Full practice guide with code
8. **Resources** (`/resources`) - Filterable resource directory
9. **Applications** (`/applications`) - Application area guides
10. **Research** (`/research`) - Research notes and source maps

### Admin Pages
1. **Dashboard** (`/admin`) - Statistics overview
2. **Tutorials** (`/admin/tutorials`) - Tutorial list with CRUD
3. **New Tutorial** (`/admin/tutorials/new`) - Tutorial creation form
4. **Resources** (`/admin/resources`) - Resource list with CRUD
5. **New Resource** (`/admin/resources/new`) - Resource creation form
6. **Tags** (`/admin/tags`) - Tag management
7. **Feedback** (`/admin/feedback`) - Feedback review

## Components

```
src/components/
├── Layout/
│   ├── RootLayout.tsx
│   ├── Sidebar.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── Roadmap/
│   ├── RoadmapTimeline.tsx
│   └── StageCard.tsx
├── Concepts/
│   ├── ConceptCard.tsx
│   └── ConceptContent.tsx
├── Frameworks/
│   └── FrameworkTable.tsx
├── Practice/
│   └── PracticeCard.tsx
├── Resources/
│   └── ResourceCard.tsx
├── UI/
│   ├── DifficultyBadge.tsx
│   ├── StageBadge.tsx
│   ├── SearchBar.tsx
│   └── CodeBlock.tsx
└── Admin/
    ├── AdminLayout.tsx
    ├── DataTable.tsx
    └── Form.tsx
```

## API Implementation

All API routes use:
- Prisma client for database operations
- Zod schemas for input validation
- Proper error handling with status codes
- JSON responses

## Environment Variables

```env
# .env.example
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

## Git Workflow

- Conventional commits (feat, docs, chore, fix, test)
- One commit per milestone minimum
- Clean working tree at milestone boundaries
- No node_modules, .env, or build artifacts committed

## Build and Run

```bash
npm install
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint check
```

## Background Runtime

```bash
# Option A: nohup
nohup npm run dev -- --host 0.0.0.0 > server.log 2>&1 &

# Option B: tmux
tmux new -s ai-agent
npm run dev -- --host 0.0.0.0
```
