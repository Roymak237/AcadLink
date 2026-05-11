import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import type { ReactNode } from 'react';
import { PageShell } from '@/components/ui/page';
import { AcademicCapIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = getCurrentUser();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[color:var(--color-border)] bg-[color:var(--color-card)]/70 backdrop-blur">
        <PageShell>
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/25 to-fuchsia-500/15 ring-1 ring-[color:var(--color-border)]">
                <AcademicCapIcon className="h-5 w-5 text-indigo-600" />
              </div>
              <Link href="/dashboard" className="text-sm font-semibold tracking-tight text-[color:var(--color-card-foreground)]">
                AcadLink
              </Link>
              <nav className="ml-6 hidden items-center gap-1 sm:flex">
                <Link
                  href="/dashboard"
                  className="rounded-lg px-3 py-2 text-sm text-[color:var(--color-muted-foreground)] hover:bg-[color:var(--color-muted)] hover:text-[color:var(--color-card-foreground)]"
                >
                  Dashboard
                </Link>
                <Link
                  href="/dashboard/timetable"
                  className="rounded-lg px-3 py-2 text-sm text-[color:var(--color-muted-foreground)] hover:bg-[color:var(--color-muted)] hover:text-[color:var(--color-card-foreground)]"
                >
                  Timetable
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              {user?.role === 'admin' ? (
                <Link
                  href="/admin"
                  className="hidden items-center gap-2 rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-card)] px-3 py-2 text-sm text-[color:var(--color-card-foreground)] hover:bg-[color:var(--color-muted)] sm:flex"
                >
                  <ShieldCheckIcon className="h-4 w-4 text-indigo-600" />
                  Admin
                </Link>
              ) : null}
              <div className="flex items-center gap-2 rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-card)] px-3 py-1.5">
                <div className="h-6 w-6 rounded-full bg-gradient-to-br from-indigo-500/40 to-cyan-500/30 ring-1 ring-[color:var(--color-border)]" />
                <span className="text-sm text-[color:var(--color-muted-foreground)]">{user?.name ?? 'Guest'}</span>
              </div>
            </div>
          </div>
        </PageShell>
      </header>

      <main className="py-6">
        <PageShell>{children}</PageShell>
      </main>
    </div>
  );
}
