# Implementation Specification

## Tech Stack (Primary)

```
Next.js 14+ (App Router)
TypeScript
Tailwind CSS
MDX (@next/mdx + @mdx-js/loader)
Prisma + SQLite
Zod (validation)
```

## Tech Stack (Fallback)

If Next.js fails:
```
VitePress / Docusaurus / Astro
JSON file-based admin storage
```

## Directory Structure

```
ai-agent-zero-to-one/
├── docs/
│   ├── project/            # Architecture, milestones, brief
│   ├── prompts/            # Execution specs for Claude Code
│   └── research/           # Source maps, comparisons, resources
├── content/
│   ├── roadmap/            # Learning roadmap content
│   ├── concepts/           # Core concept tutorials
│   ├── frameworks/         # Framework guides
│   ├── practice/           # Practice module guides
│   ├── resources/          # Resource listings
│   └── applications/       # Application area guides
├── examples/
│   ├── chatbot/            # Practice 1
│   ├── tool-agent/         # Practice 2
│   ├── react-agent/        # Practice 3
│   ├── rag-agent/          # Practice 4
│   └── multi-agent-workflow/ # Practice 5
├── src/
│   ├── app/                # Next.js App Router pages
│   │   ├── page.tsx        # Home
│   │   ├── layout.tsx      # Root layout
│   │   ├── globals.css     # Global styles
│   │   ├── roadmap/        # /roadmap
│   │   ├── concepts/       # /concepts, /concepts/[slug]
│   │   ├── frameworks/     # /frameworks
│   │   ├── practice/       # /practice, /practice/[slug]
│   │   ├── resources/      # /resources
│   │   ├── applications/   # /applications
│   │   ├── research/       # /research
│   │   ├── admin/          # /admin and sub-pages
│   │   └── api/            # API routes
│   ├── components/         # UI components
│   └── lib/                # Utilities (prisma client, etc.)
├── prisma/
│   └── schema.prisma       # Database schema
├── scripts/                # Utility scripts
├── public/                 # Static assets
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.mjs
└── README.md
```

## Required Pages

| Route | Type | Description |
|-------|------|-------------|
| `/` | Static | Home page with hero, learning path, quick links |
| `/roadmap` | Static | Interactive 9-stage learning timeline |
| `/concepts` | Static | Concept index with cards |
| `/concepts/[slug]` | Dynamic | Individual concept tutorial |
| `/frameworks` | Static | Framework comparison table |
| `/practice` | Static | Practice module index |
| `/practice/[slug]` | Dynamic | Individual practice guide with code |
| `/resources` | Static | Filterable resource directory |
| `/applications` | Static | Application area guides |
| `/research` | Static | Research notes and methodology |
| `/admin` | Static | Admin dashboard |
| `/admin/tutorials` | Client | Tutorial list with CRUD |
| `/admin/tutorials/new` | Client | Tutorial creation form |
| `/admin/resources` | Client | Resource list with CRUD |
| `/admin/resources/new` | Client | Resource creation form |
| `/admin/tags` | Client | Tag management |
| `/admin/feedback` | Client | Feedback review |

## Required API Routes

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

## Required Components

```
Navbar             — site navigation with links
Footer             — copyright and links
Sidebar            — navigation for content pages
RoadmapTimeline    — visual timeline for stages
ConceptCard        — card for concept index
FrameworkTable     — comparison table
ResourceCard       — resource listing card
PracticeCard       — practice module card
DifficultyBadge    — beginner/intermediate/advanced badge
StageBadge         — stage indicator
CodeBlock          — styled code display
```

## Database Schema

```prisma
model Tutorial {
  id          String   @id @default(cuid())
  title       String
  slug        String   @unique
  content     String
  excerpt     String   @default("")
  stage       String   @default("stage-1")
  difficulty  String   @default("beginner")
  published   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  tags        Tag[]
}

model Resource {
  id          String   @id @default(cuid())
  title       String
  url         String
  type        String
  difficulty  String   @default("beginner")
  stage       String   @default("stage-1")
  description String   @default("")
  published   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  tags        Tag[]
}

model Category {
  id          String   @id @default(cuid())
  name        String   @unique
  description String?
}

model Tag {
  id         String     @id @default(cuid())
  name       String     @unique
  tutorials  Tutorial[]
  resources  Resource[]
}

model Feedback {
  id        String   @id @default(cuid())
  name      String?
  email     String?
  message   String
  page      String?
  createdAt DateTime @default(now())
  resolved  Boolean  @default(false)
}
```

## Environment Variables

```env
# .env.example
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

## Build Commands

```bash
npm install              # Install dependencies
npx prisma db push       # Create/update database
npm run dev              # Development server
npm run build            # Production build
npm run start            # Production server
npm run lint             # ESLint check
```
