import { Brain, Activity, Settings, LayoutDashboard } from 'lucide-react';

const items = [
  { title: 'Dashboard', icon: LayoutDashboard, url: '#', active: true },
  { title: 'Memory Changes', icon: Activity, url: '#' },
  { title: 'AI Memory', icon: Brain, url: '#' },
  { title: 'Settings', icon: Settings, url: '#' },
];

export function AppSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 w-56 border-r border-graphite bg-canvas">
      <div className="flex h-14 items-center gap-2 border-b border-graphite px-4">
        <Brain className="size-5 text-text-primary" />
        <span className="font-medium text-text-primary">AI Memory</span>
      </div>
      <nav className="space-y-1 p-3">
        {items.map((item) => (
          <a
            key={item.title}
            href={item.url}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
              item.active
                ? 'bg-surface-dark text-text-primary'
                : 'text-text-muted hover:bg-surface-dark/50 hover:text-text-secondary'
            }`}
          >
            <item.icon className="size-4" />
            <span>{item.title}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
}
