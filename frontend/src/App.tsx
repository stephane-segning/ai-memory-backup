import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { SiteHeader } from '@/components/SiteHeader';
import { StatCards } from '@/components/StatCards';
import { ChangeTable } from '@/components/ChangeTable';

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-text-secondary font-sans">
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <SiteHeader />
          <main className="flex-1 space-y-6 p-6">
            <div>
              <h1 className="text-2xl font-medium tracking-tight text-text-primary">
                Memory Changes
              </h1>
              <p className="text-sm text-text-muted mt-1">
                AI memory backup activity log and audit trail.
              </p>
            </div>
            <StatCards />
            <ChangeTable />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
