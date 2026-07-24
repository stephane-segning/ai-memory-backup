# ADR-0006: Use TanStack Query for Data Fetching

## Status

Accepted

## Context

The frontend needs to fetch a list of changes from the API and keep it fresh. Traditional approaches involve `useEffect` + `useState` + `fetch()`, which leads to:
- Manual loading/error state management
- No caching — every navigation re-fetches
- No auto-refresh without `setInterval` + manual cleanup
- No deduplication of concurrent requests
- Stale data shown while refetching

## Decision

We will use **TanStack Query (React Query v5)** for all server-state management.

```typescript
// hooks.ts — the entire data layer
export function useChanges() {
  return useQuery<MemoryChange[]>({
    queryKey: ['changes'],
    queryFn: fetchChanges,
    refetchInterval: 10_000,  // auto-refresh every 10 seconds
  });
}

export function useCreateChange() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createChange,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['changes'] }),
  });
}
```

### Why TanStack Query over manual `useEffect`?

| Concern | `useEffect` + `fetch` | TanStack Query |
|---------|---------------------|----------------|
| Loading state | Manual `useState` | Automatic (`isLoading`) |
| Error state | Manual `try/catch` | Automatic (`error`) |
| Caching | None | Built-in (stale-while-revalidate) |
| Auto-refresh | `setInterval` + cleanup | `refetchInterval` one-liner |
| Deduplication | None | Automatic across components |
| Background refetch | None | Automatic on window focus + interval |
| Mutation + cache sync | Manual refetch | `invalidateQueries` one-liner |
| Boilerplate per query | ~25 lines | ~5 lines |

## Consequences

**Positive:**
- Eliminates ~25 lines of state management per query
- Auto-refresh every 10 seconds for near-real-time dashboard feel
- `invalidateQueries` after POST keeps the table in sync without manual refetch
- Built-in retry (configurable, defaults to 3) handles transient network errors
- `staleTime: 5_000` prevents refetch spam during rapid navigation

**Neutral:**
- Adds `@tanstack/react-query` dependency (~14KB gzipped)
- Requires `QueryClientProvider` wrapper in `main.tsx`

**Negative:**
- Slight learning curve for developers unfamiliar with the hook-based query model
