import { useChanges } from '@/hooks';

export function StatCards() {
  const { data = [] } = useChanges();

  const created = data.filter((c) => c.status === 'created').length;
  const modified = data.filter((c) => c.status === 'modified').length;
  const deleted = data.filter((c) => c.status === 'deleted').length;

  const cards = [
    { label: 'Created', value: created, color: 'text-emerald-400' },
    { label: 'Modified', value: modified, color: 'text-amber-400' },
    { label: 'Deleted', value: deleted, color: 'text-red-400' },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-card border border-graphite bg-surface-dark/50 p-4"
        >
          <p className="text-sm text-text-muted">{card.label}</p>
          <p className={`mt-1 text-2xl font-medium ${card.color}`}>{card.value}</p>
        </div>
      ))}
    </div>
  );
}
