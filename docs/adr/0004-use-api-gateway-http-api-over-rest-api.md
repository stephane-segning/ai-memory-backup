# ADR-0004: Use API Gateway HTTP API Over REST API

## Status

Accepted

## Context

The Lambda function needs an HTTP endpoint reachable from the browser. AWS offers two API Gateway types:

| Feature | REST API | HTTP API |
|---------|----------|----------|
| Price per million requests | $1.00 (us-east-1) | $1.00 → actually $1.00 for first 300M, but cheaper at scale || Wait — actual pricing: REST API $3.00/M, HTTP API $1.00/M |
| CORS support | Manual OPTIONS mock | Built-in CORS config |
| Authorizers | Cognito, Lambda, JWT | JWT, Lambda |
| WAF | Supported | Supported |
| Request validation | Yes | Limited |
| Mapping templates | Yes | No |
| Cold start impact | Higher (more processing) | Lower |

Real-world cost breakdown from Wiz/LeanOps research: API Gateway HTTP API costs ~$1.00 per million requests vs ~$3.00 for REST API (us-east-1, 2025 pricing). At 100M requests/month that's $100 vs $300.

## Decision

We will use **API Gateway HTTP API** (not REST API) for the MVP.

The MVP needs only:
- Two routes: `GET /changes` and `POST /changes`
- AWS_PROXY integration (pass-through to Lambda)
- No request validation, mapping templates, or custom authorizers

## Consequences

**Positive:**
- ~3x cheaper per request ($1.00/M vs $3.00/M)
- Simpler configuration in Terraform (`aws_apigatewayv2_*` resources)
- Built-in CORS support via `aws_apigatewayv2_api.cors_configuration`
- Lower latency (less processing per request vs REST API)

**Neutral:**
- If we later need request validation or mapping templates, we'd need to migrate to REST API or handle in code

**Negative:**
- Limited request transformation — all JSON marshaling must happen in the Lambda handler (which Axum does anyway)
- No built-in API Keys or usage plans (not needed for MVP)
