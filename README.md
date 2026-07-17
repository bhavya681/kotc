# King of the Circle (KOTC)

Premium combat sports website for King of the Circle — a new global combat sport where the objective is controlling the arena.

**One Circle. One Rule. One King.**

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion + GSAP
- TanStack Query + Zustand
- React Hook Form + Zod
- Prisma + PostgreSQL

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The site runs on typed seed data by default — no database required for local development.

## Database (Optional)

```bash
cp .env.example .env
# Set DATABASE_URL
npx prisma db push
npm run db:seed
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run db:seed` | Seed PostgreSQL database |

## Deployment

Deploy to Vercel. Set `DATABASE_URL` and Cloudinary env vars for production database and media.

# kotc
