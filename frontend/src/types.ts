export type ChangeStatus = 'created' | 'modified' | 'deleted';

export interface MemoryChange {
  id: string;
  timestamp: string;
  source: string;
  status: ChangeStatus;
  diff_size: string;
}

export interface CreateChangeRequest {
  source: string;
  status: ChangeStatus;
  diff_size: string;
}
