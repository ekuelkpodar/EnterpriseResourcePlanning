# Enterprise Resource Planning (ERP)

Monorepo for a modular ERP with Next.js frontend and NestJS + Prisma backend.

## Quick start

```bash
cp .env.example .env
docker-compose up -d
npm install
npm run dev
```

## Apps
- `apps/api`: NestJS API with auth, RBAC, tenancy, Prisma migrations and seeds.
- `apps/web`: Next.js App Router UI with Tailwind + shadcn/ui.
- `packages/shared`: Shared DTOs/types/validators.

## CI
- GitHub Actions workflow at `.github/workflows/ci.yml` runs install, Prisma generate/migrate, and builds API/Web against Postgres service.

## Enterprise scope
- See `docs/ERP_HARDENING.md` for upgraded requirements: multi-company/sequence/attachments, workflow rules with SLA, scoped access controls, posting profiles + dimensions + fiscal periods, inventory reservations/costing, custom fields/tags/external refs, global search/command palette/activity stream, idempotency/locking/strict transactions, observability endpoints, webhooks/imports/service accounts, AI copilot guardrails.
