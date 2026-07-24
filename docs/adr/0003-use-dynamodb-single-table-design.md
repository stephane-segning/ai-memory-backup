# ADR-0003: Use DynamoDB Single-Table Design

## Status

Accepted

## Context

The application stores an append-only change log: each record has a timestamp, source, status, and diff size. The primary access pattern is "list the N most recent changes, sorted by time descending." The MVP runs at low traffic and must stay within the AWS free tier.

## Decision

We will use **DynamoDB with a single-table design**:

- Partition key: `pk = "changes"` (all records share this key)
- Sort key: `sk = "change#<timestamp_ms>"` (enables range queries and descending sort)
- Billing mode: `PAY_PER_REQUEST` (on-demand — no provisioned capacity to manage)

### Why not PostgreSQL?

PostgreSQL on RDS would require:
- A VPC with subnets (adds complexity)
- A NAT Gateway for the Lambda to reach it (~$32/month minimum)
- Provisioned instance (even `db.t3.micro` is ~$15/month)
- Connection pooling (PgBouncer or RDS Proxy) to handle Lambda connection churn

Total estimated cost: ~$47/month just for the database, vs $0 for DynamoDB on-demand within the free tier (25GB storage + 200M reads/month free).

### Why single-table?

The MVP has a single entity type (`MemoryChange`) with a single access pattern (list recent). A single-table design with shared PK is the simplest correct solution. Normalization across multiple tables would add complexity without benefit.

## Consequences

**Positive:**
- Zero cost within free tier (200M reads + 25GB storage free per month, indefinitely)
- No VPC or NAT Gateway needed — Lambda can reach DynamoDB directly
- Single-table design is the simplest possible schema for one entity + one access pattern
- `scan_index_forward(false)` gives descending sort for free

**Neutral:**
- Adding a second entity type (e.g., "MemorySnapshot") would require either a new PK value or a new table

**Negative:**
- `AttributeValue::S(...)` construction is verbose in the AWS SDK for Rust
- No ad-hoc SQL queries — all access patterns must be designed upfront
- Single-partition design creates a hot partition if write volume exceeds 1000 WCU (not a concern for MVP)
