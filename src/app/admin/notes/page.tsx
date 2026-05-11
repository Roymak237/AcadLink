'use client';

import { useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/ui/page';
import { Button } from '@/components/ui/button';
import {
  CheckCircleIcon,
  EyeIcon,
  MagnifyingGlassIcon,
  XCircleIcon,
} from '@heroicons/react/24/outline';

const pendingNotes = [
  {
    id: '1',
    title: 'Calculus II Midterm Solutions',
    course: 'MATH202',
    uploader: 'john_doe',
    uploadedAt: '2026-05-03T14:30:00Z',
    fileName: 'calc2_midterm_solutions.pdf',
    fileSize: '2.4 MB',
    previewUrl: '/files/calc2_midterm_solutions.pdf',
    status: 'pending',
  },
  {
    id: '2',
    title: 'Organic Chemistry Summary Notes',
    course: 'CHEM301',
    uploader: 'science_guru',
    uploadedAt: '2026-05-03T09:15:00Z',
    fileName: 'ochem_summary.pdf',
    fileSize: '5.1 MB',
    previewUrl: '/files/ochem_summary.pdf',
    status: 'pending',
  },
  {
    id: '3',
    title: 'Data Structures Assignment 3 Help',
    course: 'CS201',
    uploader: 'code_helper',
    uploadedAt: '2026-05-02T16:45:00Z',
    fileName: 'ds_a3_help.pdf',
    fileSize: '1.8 MB',
    previewUrl: '/files/ds_a3_help.pdf',
    status: 'pending',
  },
];

export default function AdminNotesValidation() {
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pendingNotes;
    return pendingNotes.filter(n =>
      [n.title, n.course, n.uploader, n.fileName].some(v => v.toLowerCase().includes(q))
    );
  }, [query]);

  const handleApprove = (noteId: string) => {
    alert(`Note ${noteId} approved`);
  };

  const handleReject = (noteId: string) => {
    alert(`Note ${noteId} rejected`);
  };

  return (
    <div>
      <PageHeader
        title="Notes queue"
        description="Review uploads before they appear to students."
      />

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <CardTitle>Pending notes</CardTitle>
              <CardDescription>Search by title, course, uploader, or filename.</CardDescription>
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
              {visible.map(note => (
                <div
                  key={note.id}
                  className="rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-card)] p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[color:var(--color-card-foreground)]">
                        {note.title}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[color:var(--color-muted-foreground)]">
                        <span className="rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-muted)] px-2 py-0.5">
                          {note.course}
                        </span>
                        <span>•</span>
                        <span>by {note.uploader}</span>
                        <span>•</span>
                        <span>{new Date(note.uploadedAt).toLocaleDateString()}</span>
                      </div>
                      <div className="mt-2 text-xs text-[color:var(--color-muted-foreground)]">
                        {note.fileName} ({note.fileSize})
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:justify-end">
                      <Button
                        variant="outline"
                        onClick={() => window.open(note.previewUrl, '_blank', 'noopener,noreferrer')}
                      >
                        <EyeIcon className="h-4 w-4 text-indigo-600" />
                        Preview
                      </Button>
                      <Button onClick={() => handleApprove(note.id)}>
                        <CheckCircleIcon className="h-4 w-4" />
                        Approve
                      </Button>
                      <Button variant="outline" onClick={() => handleReject(note.id)}>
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

