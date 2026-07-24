# AI Memory Backup

A fast, cheap, and performant MVP for testing AI-memory backup with a dashboard for changes.

## Architecture

```
React SPA (Vite + TanStack Table)
        │ HTTPS
        ▼
API Gateway (HTTP API — cheapest tier)
        │
        ▼
AWS Lambda (Rust, ARM64/Graviton2)
        │
        ▼
DynamoDB (on-demand billing) ← stores memory snapshots & change log
```

## Tech Stack

| Layer | Tech | Why |
|-------|------|-----|
| Frontend | React + Vite + TanStack Table + Query | Tiny bundle, headless table, auto-refresh polling |
| API | API Gateway HTTP API | ~70% cheaper than REST API |
| Compute | Rust + Axum on Lambda (ARM64) | Sub-50ms cold starts, 20% cheaper than x86 |
| Storage | DynamoDB (on-demand) | Free tier: 200M reads + 25GB |

## Project Structure

```
ai-memory-backup/
├── backend/          # Rust + Axum Lambda API
├── frontend/          # React + Vite dashboard
└── infra/             # Terraform infrastructure
```

## Quick Start

### Backend
```bash
cd backend
cargo lambda build --release --output-type zip --target aarch64-unknown-linux-musl
cargo lambda deploy --memory 256 --timeout 5 --arch arm64 --env TABLE_NAME=ai-memory-backup
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Infrastructure
```bash
cd infra
terraform init
terraform apply
```

## Design Principles

- **SOLID**: Repository trait (DIP), thin handlers (SRP), error enum (OCP)
- **DRY**: Single fetcher, single error mapper, shared types
- **Minimum code**: Axum extractors + TanStack Query + shadcn/ui eliminate boilerplate
