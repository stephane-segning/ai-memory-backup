# Technical Documentation

This directory contains RFCs, ADRs, and design documents for the AI Memory Backup project.

## Structure

```
docs/
├── rfc/                # Request for Comments — feature proposals
│   └── 0001-ai-memory-backup-mvp.md
│
├── adr/                # Architecture Decision Records
│   ├── 0001-record-architecture-decisions.md
│   ├── 0002-use-rust-axum-on-aws-lambda.md
│   ├── 0003-use-dynamodb-single-table-design.md
│   ├── 0004-use-api-gateway-http-api-over-rest-api.md
│   ├── 0005-use-arm64-graviton2-for-lambda.md
│   ├── 0006-use-tanstack-query-for-data-fetching.md
│   ├── 0007-use-linear-changelog-design-system.md
│   └── 0008-use-terraform-for-infrastructure-as-code.md
│
├── CONTRIBUTING.md     # Contribution guidelines
└── GLOSSARY.md         # Domain terms and abbreviations
```

## ADR Format

Each ADR follows the Michael Nygard template:

```markdown
# ADR-NNNN: Title

## Status
Accepted | Proposed | Deprecated | Superseded by ADR-NNNN

## Context
The problem forces and environment.

## Decision
The choice made and the reasoning.

## Consequences
What follows from this decision — positive, neutral, and negative.
```

## RFC Format

Each RFC follows:

```markdown
# RFC-NNNN: Title

## Summary
One paragraph explaining the feature.

## Motivation
Why are we doing this?

## Detailed Design
How does it work?

## Alternatives
What else was considered?

## Open Questions
What needs to be resolved?
```
