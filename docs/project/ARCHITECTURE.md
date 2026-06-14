# Architecture

## Recommended Tech Stack

```
Next.js 14+ (App Router)
TypeScript
Tailwind CSS
MDX (@next/mdx + @mdx-js/loader)
Prisma + SQLite
Zod (validation)
```

### Why This Stack

1. **Next.js**: Unified frontend + API routes + static generation. Perfect for tutorial sites that need both static content and dynamic admin features.
2. **TypeScript**: Type safety for data models and API contracts.
3. **Tailwind CSS**: Rapid UI development with consistent design system.
4. **MDX**: Write tutorials in Markdown with embedded React components for interactive examples.
5. **Prisma + SQLite**: Zero-config local database. Easy migration to PostgreSQL later.
6. **Zod**: Runtime validation for API inputs.

## Fallback Stack

If Next.js initialization fails:

```
VitePress / Docusaurus / Astro
+ JSON file-based admin MVP
```

## Directory Structure

```
ai-agent-zero-to-one/
├── docs/
│   ├── project/          # Project planning docs
│   ├── prompts/          # Claude Code prompt specs
│   └── research/         # Research notes and source maps
├── content/
│   ├── roadmap/          # Learning roadmap pages
│   ├── concepts/         # Core concept tutorials
│   ├── frameworks/       # Framework guides and comparisons
│   ├── practice/         # Practice module guides
│   ├── resources/        # Curated resource listings
│   └── applications/     # Application area guides
├── examples/
│   ├── chatbot/          # Practice 1
│   ├── tool-agent/       # Practice 2
│   ├── react-agent/      # Practice 3
│   ├── rag-agent/        # Practice 4
│   └── multi-agent-workflow/ # Practice 5
├── scripts/              # Utility scripts
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx      # Home page
│   │   ├── layout.tsx    # Root layout
│   │   ├── roadmap/      # Learning roadmap
│   │   ├── concepts/     # Concept pages
│   │   ├── frameworks/   # Framework comparison
│   │   ├── practice/     # Practice modules
│   │   ├── resources/    # Resource directory
│   │   ├── applications/ # Application areas
│   │   ├── research/     # Research notes
│   │   └── admin/        # Admin dashboard
│   ├── components/       # Reusable UI components
│   ├── lib/              # Utilities and database
│   └── styles/           # Global styles
├── prisma/
│   └── schema.prisma     # Database schema
├── public/               # Static assets
├── .env.example
├── package.json
├── tailwind.config.ts
├── next.config.mjs
└── README.md
```

## Database Schema (Prisma + SQLite)

```prisma
model Tutorial {
  id          String   @id @default(cuid())
  title       String
  slug        String   @unique
  content     String
  stage       String
  difficulty  String
  published   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  tags        Tag[]
}

model Resource {
  id          String   @id @default(cuid())
  title       String
  url         String
  type        String   // tutorial, video, paper, github, course
  difficulty  String
  stage       String
  description String
  published   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  tags        Tag[]
}

model Category {
  id          String   @id @default(cuid())
  name        String   @unique
  description String?
  tutorials   Tutorial[]
  resources   Resource[]
}

model Tag {
  id          String   @id @default(cuid())
  name        String   @unique
  tutorials   Tutorial[]
  resources   Resource[]
}

model Feedback {
  id          String   @id @default(cuid())
  name        String?
  email       String?
  message     String
  page        String?
  createdAt   DateTime @default(now())
  resolved    Boolean  @default(false)
}
```

## Frontend Routes

| Route | Description |
|-------|-------------|
| `/` | Home page with learning path overview |
| `/roadmap` | Interactive learning roadmap |
| `/concepts` | Core concept index |
| `/concepts/[slug]` | Individual concept page |
| `/frameworks` | Framework comparison table |
| `/practice` | Practice module index |
| `/practice/[slug]` | Individual practice guide |
| `/resources` | Curated resource directory |
| `/applications` | Application area guides |
| `/research` | Research notes and source maps |
| `/admin` | Admin dashboard |
| `/admin/tutorials` | Tutorial management |
| `/admin/resources` | Resource management |
| `/admin/tags` | Tag management |
| `/admin/feedback` | Feedback management |

## API Routes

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
| GET | `/api/feedback` | List feedback |
| POST | `/api/feedback` | Submit feedback |
| GET | `/api/tags` | List tags |
| POST | `/api/tags` | Create tag |

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Next.js init fails | Fall back to VitePress/Docusaurus |
| Prisma issues | Fall back to JSON file storage |
| Web Search unavailable | Use built-in knowledge + mark for verification |
| Large content scope | Implement MVP first, expand iteratively |
