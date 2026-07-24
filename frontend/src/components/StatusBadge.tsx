import type { ChangeStatus } from '@/types';

const config: Record<ChangeStatus, { bg: string; text: string; label: string }> = {
  created: { bg: 'bg-emerald-400/10', text: 'text-emerald-400', label: 'Created' },
  modified: { bg: 'bg-amber-400/10', text: 'text-amber-400', label: 'Modified' },
  deleted: { bg: 'bg-red-400/10', text: 'text-red-400', label: 'Deleted' },
};

export function StatusBadge({ status }: { status: ChangeStatus }) {
  const c = config[status];
  return (
    <span className={`inline-flex items-center rounded-pill px-2 py-0.5 text-xs font-medium ${c.bg} ${c.text}`}>
      {c.label}
    </span>
  );
}
