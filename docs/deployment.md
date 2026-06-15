# Deployment Guide

This guide covers deploying AI Agent Zero to One to various platforms.

## Vercel (Recommended)

### Quick Deploy

1. Push your repository to GitHub
2. Import the project in [Vercel](https://vercel.com/new)
3. Vercel auto-detects Next.js — no configuration needed
4. Set environment variables (see below)
5. Deploy!

### Environment Variables

```
DATABASE_URL=file:./dev.db    # For SQLite (development)
ADMIN_PASSWORD=your-password
ADMIN_SESSION_SECRET=your-random-secret
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

### Database for Vercel

SQLite files don't persist on Vercel. For production, use **PostgreSQL**:

1. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. Set `DATABASE_URL` in Vercel to your PostgreSQL connection string:
   ```
   postgresql://user:password@host:5432/dbname?pgbouncer=true
   ```

3. Add build command in Vercel:
   ```
   npx prisma generate && npx prisma db push && npm run build
   ```

## Railway

1. Create a new project on [Railway](https://railway.app)
2. Add a PostgreSQL database service
3. Deploy from GitHub repo
4. Set environment variables:
   ```
   DATABASE_URL=${{Postgres.DATABASE_URL}}
   ADMIN_PASSWORD=your-password
   ADMIN_SESSION_SECRET=your-random-secret
   ```
5. Add a build command: `npx prisma db push && npm run build`

## Supabase (PostgreSQL)

1. Create a project on [Supabase](https://supabase.com)
2. Get the connection string from Settings > Database
3. Use it as your `DATABASE_URL`:
   ```
   postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres
   ```

## Neon (Serverless PostgreSQL)

1. Create a database on [Neon](https://neon.tech)
2. Copy the connection string
3. Set as `DATABASE_URL`:
   ```
   postgresql://user:pass@ep-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require
   ```

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | Database connection string |
| `ADMIN_PASSWORD` | Yes | Admin login password |
| `ADMIN_SESSION_SECRET` | Yes | Random string for session signing |
| `NEXT_PUBLIC_SITE_URL` | No | Public site URL |

## SQLite vs PostgreSQL

| Feature | SQLite | PostgreSQL |
|---------|--------|------------|
| Setup | Zero config | Requires server |
| Hosting | Local only | Any cloud provider |
| Performance | Good for dev | Better for production |
| Full-text search | Limited | Full support |
| Concurrent writes | Limited | Full support |
| Cost | Free | Free tier available |

**Recommendation:** Use SQLite for local development, PostgreSQL for production.

## Prisma Commands

```bash
# Push schema to database
npx prisma db push

# Generate Prisma client
npx prisma generate

# Seed database
npm run db:seed

# Open Prisma Studio (GUI)
npm run db:studio

# Reset database (WARNING: deletes all data)
npx prisma db push --force-reset
```

## Production Admin Authentication

For production deployments:

1. **Set a strong password** — `ADMIN_PASSWORD` should be complex
2. **Use a random secret** — Generate `ADMIN_SESSION_SECRET` with:
   ```bash
   openssl rand -hex 32
   ```
3. **Enable HTTPS** — Always use HTTPS in production
4. **Consider rate limiting** — Add rate limiting to login endpoint
5. **Monitor access** — Log admin login attempts

## Build & Deploy Checklist

- [ ] Environment variables set
- [ ] Database schema pushed (`npx prisma db push`)
- [ ] Database seeded (`npm run db:seed`)
- [ ] Build succeeds (`npm run build`)
- [ ] Admin login works
- [ ] Search works
- [ ] Pages load correctly
- [ ] HTTPS enabled
