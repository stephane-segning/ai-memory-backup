export function SiteHeader() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-graphite pl-56 pr-6">
      <div className="flex items-center gap-3">
        <div className="relative">
          <input
            type="text"
            placeholder="Search changes..."
            className="w-64 rounded-pill border border-graphite bg-transparent px-4 py-1.5 text-sm text-text-secondary placeholder:text-text-muted focus:border-text-muted focus:outline-none"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-text-muted">Last sync: now</span>
        <div className="size-8 rounded-full bg-surface-deep border border-graphite" />
      </div>
    </header>
  );
}
