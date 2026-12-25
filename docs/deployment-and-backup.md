# Deployment, Backup & Recovery Guide

## 1. Environment Separation
Maintain separate `DATABASE_URL` and `AUTH_SECRET` values for local, staging, and production environments. Never commit `.env` files.

## 2. Database Backups (PostgreSQL)
- Enable automated daily snapshots on your managed PostgreSQL provider (e.g. Neon, Supabase, RDS) with at least 14–30 days retention.
- Before any schema migration in production, take an on-demand snapshot and test `prisma migrate deploy` in staging first.

## 3. Existing Software Integration (Phase 6)
- Public appointment requests are saved locally in `Appointment` with status `PENDING`.
- Do not connect external HMS APIs until vendor API docs, auth keys, and field mappings are verified in a staging sandbox.
