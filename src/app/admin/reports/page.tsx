'use client';

import { useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/ui/page';
import { Button } from '@/components/ui/button';
import {
  ArrowUpRightIcon,
  CheckCircleIcon,
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';

const reports = [
  {
    id: '1',
    type: 'Inappropriate Content',
    reporter: 'student123',
    reportedUser: 'user456',
    content: 'User posted offensive language in the CS101 discussion group',
    reportedAt: '2026-05-04T08:30:00Z',
    status: 'under review',
    priority: 'high',
  },
  {
    id: '2',
    type: 'Copyright Violation',
    reporter: 'professor_smith',
    reportedUser: 'note_sharer789',
    content: 'Uploaded copyrighted textbook chapter without permission',
    reportedAt: '2026-05-03T15:45:00Z',
    status: 'under review',
    priority: 'high',
  },
  {
    id: '3',
    type: 'Spam',
    reporter: 'user111',
    reportedUser: 'spammer222',
    content: 'Repeatedly posting advertisements for external services',
    reportedAt: '2026-05-03T09:20:00Z',
    status: 'resolved',
    priority: 'medium',
  },
];

export default function AdminReports() {
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return reports;
    return reports.filter(r =>
      [r.type, r.reporter, r.reportedUser, r.content, r.status, r.priority].some(v =>
        v.toLowerCase().includes(q)
      )
    );
  }, [query]);

  const handleResolve = (reportId: string) => {
    alert(`Report ${reportId} marked as resolved`);
  };

  const handleEscalate = (reportId: string) => {
    alert(`Report ${reportId} escalated for further review`);
  };

  return (
    <div>
      <PageHeader
        title="Reports"
        description="Review and action user-generated reports."
      />

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <CardTitle>Incoming reports</CardTitle>
              <CardDescription>Search across type, users, status, or content.</CardDescription>
            </div>
            <div className="relative w-full sm:w-80">
              <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--color-muted-foreground)]" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search…"
                className="h-10 w-full rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-card)] pl-10 pr-3 text-sm text-[color:var(--color-card-foreground)] shadow-sm outline-none focus:ring-2 focus:ring-[color:var(--color-ring)]"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          {visible.length ? (
            <div className="space-y-3">
              {visible.map(r => (
                <div
                  key={r.id}
                  className="rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-card)] p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="text-sm font-semibold text-[color:var(--color-card-foreground)]">
                          {r.type}
                        </div>
                        <span
                          className={[
                            'rounded-full border px-2 py-0.5 text-xs',
                            r.priority === 'high'
                              ? 'border-rose-500/20 bg-rose-500/10 text-rose-700'
                              : r.priority === 'medium'
                                ? 'border-amber-500/20 bg-amber-500/10 text-amber-800'
                                : 'border-indigo-500/20 bg-indigo-500/10 text-indigo-700',
                          ].join(' ')}
                        >
                          {r.priority.toUpperCase()}
                        </span>
                        <span
                          className={[
                            'rounded-full border px-2 py-0.5 text-xs',
                            r.status === 'under review'
                              ? 'border-amber-500/20 bg-amber-500/10 text-amber-800'
                              : r.status === 'resolved'
                                ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700'
                                : 'border-slate-500/20 bg-slate-500/10 text-slate-700',
                          ].join(' ')}
                        >
                          {r.status}
                        </span>
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[color:var(--color-muted-foreground)]">
                        <span>Reported by {r.reporter}</span>
                        <span>•</span>
                        <span>Against {r.reportedUser}</span>
                        <span>•</span>
                        <span>{new Date(r.reportedAt).toLocaleDateString()}</span>
                      </div>

                      <p className="mt-3 text-sm text-[color:var(--color-muted-foreground)]">{r.content}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:justify-end">
                      <Button onClick={() => handleResolve(r.id)}>
                        <CheckCircleIcon className="h-4 w-4" />
                        Resolve
                      </Button>
                      <Button variant="outline" onClick={() => handleEscalate(r.id)}>
                        <ArrowUpRightIcon className="h-4 w-4 text-indigo-600" />
                        Escalate
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-muted)] p-10 text-center">
              <div className="text-sm font-medium text-[color:var(--color-card-foreground)]">No results</div>
              <div className="mt-1 text-sm text-[color:var(--color-muted-foreground)]">
                Try a different search term.
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

