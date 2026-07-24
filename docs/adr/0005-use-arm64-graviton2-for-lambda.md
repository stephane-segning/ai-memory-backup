# ADR-0005: Use ARM64 (Graviton2) for Lambda

## Status

Accepted

## Context

AWS Lambda supports two processor architectures:

| Architecture | Price (per GB-second) | Performance |
|-------------|----------------------|-------------|
| x86_64 | $0.0000166667 | Baseline |
| arm64 (Graviton2) | $0.0000133334 (20% cheaper) | Up to 19% faster |

AWS reports up to 34% better price/performance for Graviton2 on Lambda.

## Decision

We will deploy the Lambda function on **arm64 (Graviton2)**:

```hcl
# infra/main.tf
resource "aws_lambda_function" "api" {
  architectures = ["arm64"]
}
```

```bash
# Build command
cargo lambda build --release --output-type zip --target aarch64-unknown-linux-musl
```

The Rust binary is cross-compiled for `aarch64-unknown-linux-musl` (static-linked, no dynamic dependencies).

## Consequences

**Positive:**
- 20% lower per-GB-second compute cost (automatic, no code change)
- Up to 19% faster execution for compute-bound workloads
- Combined: ~34% better price/performance vs x86_64
- Keeps MVP comfortably within free tier: 256MB × 50ms × 1M requests = 12,800 GB-s (well under 400K free)

**Negative:**
- Must cross-compile for `aarch64-unknown-linux-musl` — slight build complexity vs native x86 build
- Some third-party crates may not have pre-built ARM binaries (rare for mainstream crates; not an issue for our dependencies)
