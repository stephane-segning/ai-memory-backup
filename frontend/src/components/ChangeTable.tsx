import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
} from '@tanstack/react-table';
import { useChanges } from '@/hooks';
import { StatusBadge } from './StatusBadge';
import type { MemoryChange, ChangeStatus } from '@/types';

const columns: ColumnDef<MemoryChange>[] = [
  {
    accessorKey: 'timestamp',
    header: 'Time',
    cell: ({ getValue }) => {
      const val = getValue<string>();
      return val ? new Date(val).toLocaleString() : '—';
    },
  },
  {
    accessorKey: 'source',
    header: 'Source',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ getValue }) => <StatusBadge status={getValue() as ChangeStatus} />,
  },
  {
    accessorKey: 'diff_size',
    header: 'Diff',
    cell: ({ getValue }) => (
      <span className="font-mono text-xs text-text-muted">{getValue<string>()}</span>
    ),
  },
];

export function ChangeTable() {
  const { data = [], isLoading } = useChanges();

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center rounded-card border border-graphite bg-surface-dark/30 p-8">
        <p className="text-sm text-text-muted">Loading changes...</p>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-card border border-graphite bg-surface-dark/30 p-12">
        <p className="text-sm text-text-muted">No memory changes recorded yet.</p>
        <p className="mt-1 text-xs text-text-muted/60">Changes will appear here automatically.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-card border border-graphite bg-surface-dark/30">
      <table className="w-full">
        <thead>
          <tr className="border-b border-graphite bg-surface-dark/50">
            {table.getHeaderGroups().map((hg) =>
              hg.headers.map((h) => (
                <th
                  key={h.id}
                  className="px-4 py-3 text-left text-xs font-medium text-text-muted"
                >
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              )),
            )}
          </tr>
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className="border-b border-graphite/50 transition-colors hover:bg-surface-dark/50"
            >
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-3 text-sm text-text-secondary">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
