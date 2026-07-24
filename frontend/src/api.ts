import type { MemoryChange, CreateChangeRequest } from './types';

const API_URL = import.meta.env.VITE_API_URL || '';

/// Single fetcher — reused by useQuery and useMutation (DRY).
export async function fetchChanges(): Promise<MemoryChange[]> {
  const res = await fetch(`${API_URL}/changes`);
  if (!res.ok) throw new Error('Failed to fetch changes');
  return res.json();
}

export async function createChange(req: CreateChangeRequest): Promise<MemoryChange> {
  const res = await fetch(`${API_URL}/changes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  });
  if (!res.ok) throw new Error('Failed to create change');
  return res.json();
}
