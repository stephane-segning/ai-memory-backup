# Glossary

## Domain Terms

| Term | Definition |
|------|------------|
| **AI Memory** | Persistent state maintained by an AI agent or assistant — conversation history, learned preferences, factual knowledge. |
| **Memory Change** | A single recorded modification to AI memory — either created, modified, or deleted. |
| **Memory Backup** | A point-in-time snapshot of AI memory state. In this MVP, changes are recorded as an append-only log rather than full snapshots. |
| **Change Log** | The ordered list of memory changes, sorted by timestamp descending. Displayed in the dashboard table. |
| **Diff Size** | A human-readable string representing the size of the change (e.g., `+247b`, `-1.2KB`). |

## Technical Terms

| Term | Definition |
|------|------------|
| **ADR** | Architecture Decision Record — a short markdown document capturing a single architectural choice and its rationale. |
| **RFC** | Request for Comments — a proposal document for new features or significant changes. |
| **DIP** | Dependency Inversion Principle — depend on abstractions (traits/interfaces), not concrete implementations. |
| **SRP** | Single Responsibility Principle — each module/class has one reason to change. |
| **OCP** | Open/Closed Principle — open for extension, closed for modification. |
| **Graviton2** | AWS-designed ARM64 processor used by Lambda. 20% cheaper and up to 19% faster than x86. |
| **HTTP API** | The cheaper, simpler API Gateway tier ($1.00/M requests vs $3.00/M for REST API). |
