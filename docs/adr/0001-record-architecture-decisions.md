# ADR-0001: Record Architecture Decisions

## Status

Accepted

## Context

We are building an MVP for AI memory backup that needs to be fast, cheap, and performant. Many architectural choices were made during initial design (language, framework, cloud provider, database, UI library). Without recorded decisions, the team risks re-litigating the same questions or making inconsistent choices as the project grows.

## Decision

We will record architecture decisions using the ADR (Architecture Decision Record) format popularized by Michael Nygard. Each ADR is a short markdown file in `docs/adr/` numbered sequentially. ADRs are immutable once accepted — if a decision is reversed, a new ADR supersedes the old one.

## Consequences

**Positive:**
- Future contributors can understand *why* a choice was made, not just *what* was chosen
- Prevents circular debates about settled decisions
- Creates an audit trail of technical evolution

**Neutral:**
- Slight overhead in writing an ADR for each significant decision

**Negative:**
- ADRs can become stale if not maintained when context changes
