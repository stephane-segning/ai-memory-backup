# ADR-0002: Use Rust + Axum on AWS Lambda

## Status

Accepted

## Context

The backend must handle HTTP requests (GET/POST /changes), serialize/deserialize JSON, and persist to DynamoDB. It must be deployable as a serverless function with minimal cold-start latency and minimal cost. The team wants the least amount of code possible while keeping clean architecture (SOLID, DRY).

Candidate runtimes:

| Runtime | Cold Start (typical) | Memory (idle) | DX |
|---------|---------------------|---------------|-----|
| Node.js 20 | 200-500ms | 128MB+ | Good (Express/Fastify) |
| Python 3.12 | 300-800ms | 128MB+ | Fair (FastAPI) |
| Go 1.22 | 50-150ms | 64MB+ | Good (net/http) |
| Rust (provided.al2023) | 10-50ms | 128MB | Excellent (Axum) |

## Decision

We will use **Rust** with the **Axum** web framework running on AWS Lambda via `cargo-lambda`.

### Why Axum over raw `lambda_http`

- **Extractors**: `Json<T>`, `State`, `Query` eliminate manual deserialization and dispatch — handlers become 3 lines
- **Routing**: `.route("/changes", get().post())` replaces match-on-method blocks
- **State injection**: `with_state(repo)` auto-injects dependencies into every handler — zero DI boilerplate
- **Error handling**: `IntoResponse` trait provides a single conversion point from domain error → HTTP response

### Why Rust over Node.js/Go/Python

- **Cold starts**: Rust binary is ~5MB static-linked musl; init is sub-50ms vs 200-800ms for interpreted runtimes
- **Memory**: Rust uses less memory per invocation, staying within free tier longer
- **Cost**: Lower memory × shorter duration = fewer GB-seconds billed
- **Safety**: Compile-time guarantees eliminate null-pointer and data-race classes of bugs

## Consequences

**Positive:**
- Sub-50ms cold starts keep P99 latency under 200ms even with API Gateway overhead
- Memory and compute costs stay within the AWS Lambda free tier (1M req + 400K GB-s/month)
- Axum extractors eliminate ~60% of handler boilerplate vs raw `lambda_http`
- `thiserror` crate centralizes error handling in a single `AppError` enum

**Neutral:**
- Rust has a steeper learning curve than Node.js/Python (acceptable for a small team)
- Build times are longer (~30s release vs ~5s for Node.js)

**Negative:**
- AWS SDK for Rust is less mature than for Node.js/Python — some APIs require manual AttributeValue construction
- Fewer examples and community resources for Rust-on-Lambda vs Node.js-on-Lambda
- `cargo-lambda` is an additional tool dependency
