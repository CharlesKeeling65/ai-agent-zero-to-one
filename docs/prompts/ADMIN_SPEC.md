# Admin Backend Specification

## Overview

A lightweight admin system for managing tutorial content, resources, and user feedback. No complex authentication required for MVP — the admin is accessible at `/admin` and sub-routes.

## Admin Pages

### Dashboard (`/admin`)

Display counts:
- Total tutorials
- Total resources
- Total tags
- Total feedback items

Quick action links:
- Create new tutorial
- Create new resource
- View feedback

### Tutorial Management (`/admin/tutorials`)

- **List**: Show all tutorials with title, stage, difficulty, published status
- **Create** (`/admin/tutorials/new`): Form with title, slug, content, excerpt, stage, difficulty
- **Edit**: Inline or page-based editing
- **Delete**: Delete with confirmation

### Resource Management (`/admin/resources`)

- **List**: Show all resources with title, URL, type, difficulty, stage
- **Create** (`/admin/resources/new`): Form with title, URL, type, difficulty, stage, description
- **Edit**: Inline or page-based editing
- **Delete**: Delete with confirmation

### Tag Management (`/admin/tags`)

- **List**: Show all tags
- **Create**: Input field with add button
- **Delete**: Remove tag

### Feedback Management (`/admin/feedback`)

- **List**: Show all feedback with name, message, page, date
- **View**: Read full feedback
- **Mark Resolved**: Toggle resolved status

## API Endpoints

### Tutorials

```
GET    /api/tutorials          → list all
POST   /api/tutorials          → create new
GET    /api/tutorials/[id]     → get one
PUT    /api/tutorials/[id]     → update
DELETE /api/tutorials/[id]     → delete
```

### Resources

```
GET    /api/resources          → list all
POST   /api/resources          → create new
GET    /api/resources/[id]     → get one
PUT    /api/resources/[id]     → update
DELETE /api/resources/[id]     → delete
```

### Tags

```
GET    /api/tags               → list all
POST   /api/tags               → create new
DELETE /api/tags/[id]          → delete
```

### Feedback

```
GET    /api/feedback           → list all
POST   /api/feedback           → submit new
PUT    /api/feedback/[id]      → update (mark resolved)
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

## Degradation Strategy

If Prisma fails:

1. Try alternative Prisma configuration
2. Fall back to JSON file storage in `data/` directory
3. Implement same API interface with JSON read/write
4. Document the degradation in README

## Client-Side State

Admin pages use React `useState` + `useEffect` for data fetching. No additional state management library needed for MVP.

## Validation

Use Zod schemas for API input validation:

```typescript
const TutorialSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  content: z.string().min(1),
  excerpt: z.string().optional(),
  stage: z.string().optional(),
  difficulty: z.string().optional(),
});
```
