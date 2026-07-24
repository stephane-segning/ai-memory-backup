import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchChanges, createChange } from './api';
import type { CreateChangeRequest, MemoryChange } from './types';

/// Polls the change log every 10 seconds — no manual useEffect or state.
export function useChanges() {
  return useQuery<MemoryChange[]>({
    queryKey: ['changes'],
    queryFn: fetchChanges,
    refetchInterval: 10_000,
  });
}

/// Mutation that auto-invalidates the list on success — cache stays in sync.
export function useCreateChange() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: CreateChangeRequest) => createChange(req),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['changes'] }),
  });
}
