# QA & Defect Register — Dr. Sonagra Medical & Surgical Center

## 1. Executed Automated Checks
- `tsc --noEmit`: Passed (0 errors).
- `vitest run`: Passed (`tests/validation.test.ts` + `tests/api.test.ts`).
- `next build`: Passed (all 22 routes compiled).

## 2. Defect & Dependency Register
| Issue ID | Module | Severity | Description | Steps to Reproduce | Expected Result | Actual Result | Proposed Fix | Retest Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **QA-001** | `next.config.ts` / Build | High | `next build` failed under TypeScript 7.1.2 (`fileExists` error and TS7 API incompatibility). | Run `npm run build` with TS 7.1.2. | Clean Next.js 15 production build. | Build exited with code 1. | Replaced with `next.config.mjs` (explicit `@` alias) and pinned `typescript@5.8.3`. | **Resolved & Verified** (`next build` exit 0) |
| **QA-002** | Validation (`zod` v4) | Medium | `z.literal(true, { errorMap })` failed TypeScript check under Zod v4. | Run `npm run typecheck`. | `tsc --noEmit` exits 0. | `TS2769` on `consentAccepted`. | Updated to `z.literal(true, { message })`. | **Resolved & Verified** (`tsc` exit 0) |
| **QA-003** | Database (`DATABASE_URL`) | High | Live PostgreSQL instance is not provisioned in this environment. | Run `npx prisma db push`. | Schema pushed & seeded. | No local `psql`/DB configured. | Provision PostgreSQL, set `DATABASE_URL` in `.env`, run `db:push` & `db:seed`. | **Open (Env Dependency)** |
| **QA-004** | 3D & Media Assets | High | Hospital photos, logo, and downloaded `.glb` models have not been supplied yet. | Open `/` or `/facilities`. | Photorealistic hospital 3D scene. | Conceptual 3D massing preview shown. | Supply & audit assets in `docs/assets/asset-register.csv` and update `src/three/asset-manifest.ts`. | **Open (Asset Dependency)** |
| **QA-005** | Existing HMS & Notifications | Medium | Existing hospital software API docs and SMTP/SMS credentials not supplied. | Submit appointment or review `/admin`. | Live HMS sync & SMS/Email delivery. | Requests saved locally; notifications logged as `SKIPPED`. | Supply vendor API docs and provider keys in `.env`. | **Open (External Dependency)** |
