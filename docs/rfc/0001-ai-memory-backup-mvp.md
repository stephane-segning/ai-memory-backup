# RFC-0001: AI Memory Backup MVP

## Summary

A serverless application that records AI memory backup changes (created, modified, deleted) to DynamoDB and surfaces them through a real-time React dashboard with status badges, stat cards, and auto-refresh polling. The system is designed to be fast, cheap, and performant — running entirely within the AWS Lambda free tier for MVP-scale traffic.

## Motivation

AI agents and assistants increasingly maintain persistent memory (conversation history, learned preferences, factual knowledge). There is no standardized way to audit what changed in that memory, when, and why. This MVP tests the hypothesis that a lightweight change-log dashboard — modeled on audit-log patterns from products like Linear, Zapier, and Resend — provides sufficient visibility for developers to trust and debug AI memory backups.

### Goals

- Record every memory change with timestamp, source, status, and diff size
- Display changes in a paginated, sortable table with auto-refresh
- Show aggregate counts (created / modified / deleted) as stat cards
- Deploy for near-zero cost (under $5/month at MVP scale)
- Write the least amount of code possible by leveraging framework extractors and headless UI libraries

### Non-Goals

- Full-text search across memory content (MVP uses simple sort + filter)
- User authentication and multi-tenancy (MVP is single-user)
- Real-time WebSocket push (MVP uses 10-second polling)
- Memory diff visualization (MVP shows diff size string only)
- Point-in-time memory restoration (MVP is append-only log)

## Detailed Design

### Data Model

Single-table DynamoDB design:

```
Table: ai-memory-backup
PK: "changes"              (all changes share this partition key)
SK: "change#<timestamp_ms>" (sort key, enables range queries)

Attributes:
  timestamp   String  (ISO 8601, e.g. 2026-07-24T05:10:12Z)
  source      String  (who/what made the change, e.g. "ai-memory-agent")
  status      String  (JSON-serialized enum: "created" | "modified" | "deleted")
  diff_size   String  (human-readable diff, e.g. "+247b" or "-1.2KB")
```

Query patterns:
1. `GET /changes` → `Query pk = "changes" ORDER BY sk DESC LIMIT 50`
2. Future: `Query pk = "changes" AND sk BETWEEN "change#START" AND "change#END"`

### API Surface

```
GET  /changes     → 200 OK, { id, timestamp, source, status, diff_size }[]
POST /changes     → 201 Created, { id, timestamp, source, status, diff_size }
                   Body: { source, status, diff_size }
```

### System Architecture

```
React SPA (Vite + TanStack)
      │ HTTPS
      ▼
API Gateway HTTP API ──► AWS Lambda (Rust/Axum, ARM64)
                                │
                                ▼
                        DynamoDB (on-demand)
```

### Frontend Architecture

```
App.tsx
├── AppSidebar          (fixed left navigation)
├── SiteHeader          (search bar, sync status)
└── main
    ├── StatCards        (aggregate counts from useChanges())
    └── ChangeTable      (TanStack Table + TanStack Query polling)
        ├── StatusBadge  (color-coded pill: green/amber/red)
        └── Empty State  (guidance when no changes exist)
```

Data pipeline:
```
TanStack Query (useChanges, refetchInterval: 10s)
    → fetchChanges() (api.ts)
        → GET /changes
            → Lambda (Axum Json extractor)
                → DynamoDB Query
            ← JSON response
        ← MemoryChange[]
    ← cached + auto-refreshed
```

### SOLID Application

| Principle | Where |
|-----------|-------|
| SRP | `handlers.rs` — each handler does only: extract, delegate, respond |
| OCP | `AppError` enum — new variants don't break existing match arms |
| LSP | `Arc<dyn ChangeRepository>` — any impl substitutes transparently |
| ISP | `CreateChangeRequest` — client DTO separate from `MemoryChange` entity |
| DIP | Handlers depend on trait, not `DynamoChangeRepository` concrete type |

## Alternatives Considered

| Alternative | Why Rejected |
|-------------|-------------|
| Node.js/Express on Lambda | More boilerplate, longer cold starts, higher memory |
| Go on Lambda | Good option but less ergonomic web framework than Axum extractors |
| Python/FastAPI on Lambda | Cold starts 3-5x longer, higher memory, more cost |
| REST API Gateway instead of HTTP API | ~3x more expensive per request |
| PostgreSQL instead of DynamoDB | Requires VPC + NAT Gateway (adds ~$32/mo), overkill for append-only log |
| WebSocket push instead of polling | Real-time but adds Connection Manager cost and complexity |
| shadcn/ui components instead of hand-built | Used — but scaffolded dashboard block adds 19 components; MVP uses minimal subset |

## Open Questions

1. **Diff size format**: Should `diff_size` store a structured diff (JSON with additions/deletions) or keep the human-readable string (`+247b`) for MVP?
2. **Status enum**: Do we need a fourth status like `"restored"` for point-in-time recovery, or is append-only sufficient for the MVP?
3. **Retention policy**: Should old changes be auto-purged after N days, or is the DynamoDB on-demand free tier generous enough to keep everything indefinitely?
4. **Search**: When should we add a GSI on `source` to enable filtering by source without scanning?

## References

- [AWS Lambda pricing](https://aws.amazon.com/lambda/pricing/)
- [TanStack Query polling docs](https://tanstack.com/query/latest/docs/framework/react/guides/polling)
- [Axum extractors](https://github.com/tokio-rs/axum/blob/main/axum/src/docs/extract.md)
- Linear changelog design system (Refero style reference)
- Refero UX flow: Resend "Sent Emails — Search & Filter"
