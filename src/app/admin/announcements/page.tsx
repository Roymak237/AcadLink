'use client';

import { useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/ui/page';
import { Button } from '@/components/ui/button';
import {
  CheckCircleIcon,
  MagnifyingGlassIcon,
  XCircleIcon,
} from '@heroicons/react/24/outline';

const pendingAnnouncements = [
  {
    id: '1',
    title: 'Final Exam Schedule Released',
    course: 'All Courses',
    postedBy: 'admin',
    postedAt: '2026-05-03T10:00:00Z',
    content:
      'The final exam schedule for the spring semester has been released. Please check your respective department pages for details.',
    priority: 'high',
    status: 'pending',
  },
  {
    id: '2',
    title: 'Campus Maintenance Notice',
    course: 'Campus Wide',
    postedBy: 'facilities',
    postedAt: '2026-05-02T16:30:00Z',
    content:
      'There will be scheduled maintenance on the east wing buildings from 8 PM to 6 AM tomorrow. Please plan accordingly.',
    priority: 'medium',
    status: 'pending',
  },
  {
    id: '3',
    title: 'Guest Lecture: AI in Education',
    course: 'EDU401',
    postedBy: 'events',
    postedAt: '2026-05-01T14:20:00Z',
    content:
      'Join us for a guest lecture by Dr. Jane Smith on the applications of AI in modern education. Room 205, Engineering Building.',
    priority: 'low',
    status: 'pending',
  },
];

export default function AdminAnnouncementsValidation() {
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pendingAnnouncements;
    return pendingAnnouncements.filter(a =>
      [a.title, a.course, a.postedBy, a.content].some(v => v.toLowerCase().includes(q))
    );
  }, [query]);

  const handleApprove = (announcementId: string) => {
    alert(`Announcement ${announcementId} approved`);
  };

  const handleReject = (announcementId: string) => {
    alert(`Announcement ${announcementId} rejected`);
  };

  return (
    <div>
      <PageHeader
        title="Announcements queue"
        description="Approve important updates before publishing."
      />

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <CardTitle>Pending announcements</CardTitle>
              <CardDescription>Search by title, course, poster, or content.</CardDescription>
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
              {visible.map(a => (
                <div
                  key={a.id}
                  className="rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-card)] p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="text-sm font-semibold text-[color:var(--color-card-foreground)]">
                          {a.title}
                        </div>
                        <span
                          className={[
                            'rounded-full border px-2 py-0.5 text-xs',
                            a.priority === 'high'
                              ? 'border-rose-500/20 bg-rose-500/10 text-rose-700'
                              : a.priority === 'medium'
                                ? 'border-amber-500/20 bg-amber-500/10 text-amber-800'
                                : 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700',
                          ].join(' ')}
                        >
                          {a.priority.toUpperCase()}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[color:var(--color-muted-foreground)]">
                        <span className="rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-muted)] px-2 py-0.5">
                          {a.course}
                        </span>
                        <span>•</span>
                        <span>by {a.postedBy}</span>
                        <span>•</span>
                        <span>{new Date(a.postedAt).toLocaleDateString()}</span>
                      </div>
                      <p className="mt-3 text-sm text-[color:var(--color-muted-foreground)]">{a.content}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:justify-end">
                      <Button onClick={() => handleApprove(a.id)}>
                        <CheckCircleIcon className="h-4 w-4" />
                        Approve
                      </Button>
                      <Button variant="outline" onClick={() => handleReject(a.id)}>
                        <XCircleIcon className="h-4 w-4 text-rose-600" />
                        Reject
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

