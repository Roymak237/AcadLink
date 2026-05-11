import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import type { ReactNode } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { PageShell } from '@/components/ui/page';

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = getCurrentUser();
  if (!user || user.role !== 'admin') {
    // Redirect to home if not admin
    redirect('/');
  }

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 py-6">
        <PageShell>{children}</PageShell>
      </main>
    </div>
  );
}
