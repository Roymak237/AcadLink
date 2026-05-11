import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/ui/page';
import {
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Your student command center"
        description="Timetable, notes, announcements, and discussions — in one clean space."
        actions={
          <Link href="/dashboard/timetable">
            <Button>
              <CalendarDaysIcon className="h-4 w-4" />
              Open timetable
            </Button>
          </Link>
        }
      />

      <Card className="overflow-hidden">
        <div className="relative px-6 py-6 sm:px-8 sm:py-8">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-fuchsia-500/5 to-cyan-500/10" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-card)] px-3 py-1 text-xs text-[color:var(--color-muted-foreground)]">
                <SparklesIcon className="h-3.5 w-3.5 text-indigo-600" />
                Quick actions
              </p>
              <h2 className="mt-3 text-xl font-semibold tracking-tight text-[color:var(--color-card-foreground)]">
                Start with what matters today
              </h2>
              <p className="mt-2 text-sm text-[color:var(--color-muted-foreground)]">
                Jump into your schedule, upload notes, or check important updates.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/dashboard/timetable">
                <Button variant="outline">
                  <CalendarDaysIcon className="h-4 w-4 text-indigo-600" />
                  Timetable
                </Button>
              </Link>
              <Button variant="outline" disabled>
                <DocumentTextIcon className="h-4 w-4 text-indigo-600" />
                Notes (soon)
              </Button>
              <Button variant="outline" disabled>
                <ChatBubbleLeftRightIcon className="h-4 w-4 text-indigo-600" />
                Chat (soon)
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="group">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 ring-1 ring-[color:var(--color-border)]">
                <CalendarDaysIcon className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <CardTitle>Timetable</CardTitle>
                <CardDescription>Plan your week in minutes.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/timetable" className="inline-flex">
              <Button className="w-full" variant="outline">
                Open calendar
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="opacity-75">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-fuchsia-500/10 ring-1 ring-[color:var(--color-border)]">
                <DocumentTextIcon className="h-5 w-5 text-fuchsia-600" />
              </div>
              <div>
                <CardTitle>Notes</CardTitle>
                <CardDescription>Share & discover materials.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="outline" disabled>
              Coming soon
            </Button>
          </CardContent>
        </Card>

        <Card className="opacity-75">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 ring-1 ring-[color:var(--color-border)]">
                <ChatBubbleLeftRightIcon className="h-5 w-5 text-cyan-600" />
              </div>
              <div>
                <CardTitle>Chat</CardTitle>
                <CardDescription>Discuss with classmates.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="outline" disabled>
              Coming soon
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
