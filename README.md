# Dr. Sonagra Medical & Surgical Center — Digital Platform

Commercial 3D hospital website and secure operations portal built with Next.js, TypeScript, Tailwind CSS, Three.js / React Three Fiber, and PostgreSQL + Prisma.

## Quick Start

1. Copy `.env.example` to `.env` and configure `DATABASE_URL` and `AUTH_SECRET` (32+ chars).
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Generate Prisma client, push schema, and seed initial roles + hospital settings:
   ```bash
   npx prisma generate
   npx prisma db push
   npm run db:seed
   ```
4. Run development server:
   ```bash
   npm run dev
   ```

## Scripts
- `npm run dev` — Start local Next.js dev server
- `npm run build` — Production build
- `npm run typecheck` — Run TypeScript compiler checks
- `npm test` — Run Vitest suite

# sonagra_hospital_v01
