# Contributing to AI Memory Backup

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/stephane-segning/ai-memory-backup.git
   cd ai-memory-backup
   ```

2. **Backend development**
   ```bash
   cd backend
   cargo lambda watch --env TABLE_NAME=ai-memory-backup
   # Runs a local Lambda emulator on http://localhost:3000
   ```

3. **Frontend development**
   ```bash
   cd frontend
   cp .env.example .env  # Set VITE_API_URL if backend is remote
   npm install
   npm run dev            # Runs on http://localhost:5173
   ```

## Architecture

See `docs/adr/` for architecture decision records and `docs/rfc/` for feature proposals.

### Key principles

- **SOLID**: Repository trait (DIP), thin handlers (SRP), error enum (OCP)
- **DRY**: Single fetcher, single error mapper, shared types
- **Minimum code**: Framework extractors and headless UI libraries eliminate boilerplate

## Code Style

### Rust
- Follow `cargo fmt` and `cargo clippy` standards
- Handlers must be thin: extract → delegate → respond (no business logic in handlers)
- All AWS SDK clients initialized in `main()`, not in handlers

### TypeScript/React
- Strict mode (`tsconfig.json` has `"strict": true`)
- No `any` types — use generics or proper interfaces
- Data fetching goes through TanStack Query hooks (`useChanges`, `useCreateChange`) — do not use `useEffect` + `fetch` directly

## Commit Convention

```
<type>(<scope>): <description>

<body>

<footer>
```

Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`

Examples:
```
feat(backend): add GET /changes/:id endpoint
fix(frontend): handle empty diff_size in table cell
docs(adr): add ADR-0009 for WebSocket upgrade
```

## Pull Request Process

1. Create a feature branch: `git checkout -b feat/my-feature`
2. Ensure `cargo clippy` and `npm run build` pass
3. Reference any relevant ADRs or RFCs in the PR description
4. Squash-merge to `main`

## Adding a New ADR

1. Copy `docs/adr/0001-record-architecture-decisions.md` as a template
2. Number it sequentially (e.g., `0009-my-decision.md`)
3. Status: `Proposed` → `Accepted` after review
4. Link from `docs/README.md`

## Adding a New RFC

1. Copy `docs/rfc/0001-ai-memory-backup-mvp.md` as a template
2. Number it sequentially (e.g., `0002-my-feature.md`)
3. Fill in Summary, Motivation, Detailed Design, Alternatives, Open Questions
4. Submit a PR for discussion
