# Art Garage Merch

E-commerce monorepo — Medusa v2 backend + Next.js 14 storefront.

## Stack

- **Backend:** Medusa v2, TypeScript
- **Storefront:** Next.js 14 (App Router), Tailwind, shadcn/ui, framer-motion
- **DB:** PostgreSQL 16
- **Cache / queues:** Redis 7
- **Media:** S3-compatible (MinIO locally, R2/B2 in prod)
- **Payments:** MAIB (Moldova) — custom Medusa provider
- **ERP sync:** 1C → Medusa worker (CommerceML)

## Structure

```
apps/
  backend/      → Medusa v2 API + admin
  storefront/   → Next.js 14 public site
packages/       → shared code (types, utils) — to be added
```

## Prerequisites

- Node 20+ (see `.nvmrc`)
- pnpm 9+
- Docker + Compose

## Quick start

```bash
cp .env.example .env
pnpm install
pnpm infra:up          # Postgres + Redis + MinIO
pnpm dev               # backend + storefront in parallel
```

- Backend:    http://localhost:9000
- Admin:      http://localhost:9000/app
- Storefront: http://localhost:8000
- MinIO UI:   http://localhost:9001  (minio / minio12345)

## Useful

```bash
pnpm infra:down        # stop infra
pnpm infra:reset       # wipe DB + volumes and recreate
```
