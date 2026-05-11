import type { ComponentType } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/ui/page';
import {
  BellAlertIcon,
  DocumentTextIcon,
  FlagIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';

type IconType = ComponentType<{ className?: string }>;

export default function AdminDashboard() {
  const stats = {
    pendingNotes: 12,
    pendingAnnouncements: 5,
    totalUsers: 1245,
    activeReports: 3,
  };

  return (
    <div>
      <PageHeader
        title="Admin dashboard"
        description="Moderation overview and quick access to review queues."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Pending notes" value={stats.pendingNotes} Icon={DocumentTextIcon} tone="indigo" />
        <StatCard
          title="Pending announcements"
          value={stats.pendingAnnouncements}
          Icon={BellAlertIcon}
          tone="fuchsia"
        />
        <StatCard title="Total users" value={stats.totalUsers} Icon={UsersIcon} tone="cyan" />
        <StatCard title="Active reports" value={stats.activeReports} Icon={FlagIcon} tone="amber" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardDescription>What’s happening in the last few hours.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="space-y-3">
              <ActivityRow
                Icon={DocumentTextIcon}
                title="New note uploaded"
                detail="Calculus II Midterm Solutions"
                meta="2 hours ago • Awaiting validation"
              />
              <ActivityRow
                Icon={BellAlertIcon}
                title="Announcement posted"
                detail="Final Exam Schedule Released"
                meta="5 hours ago • Published"
              />
              <ActivityRow
                Icon={FlagIcon}
                title="New report"
                detail="Inappropriate comment in CS101"
                meta="1 hour ago • Under review"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Today’s focus</CardTitle>
            <CardDescription>Suggested next actions.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ul className="space-y-2 text-sm text-[color:var(--color-muted-foreground)]">
              <li className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-muted)] px-4 py-3">
                Review pending notes and announcements.
              </li>
              <li className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-muted)] px-4 py-3">
                Triage high-priority reports.
              </li>
              <li className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-muted)] px-4 py-3">
                Publish urgent updates first.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  Icon,
  tone,
}: {
  title: string;
  value: number;
  Icon: IconType;
  tone: 'indigo' | 'fuchsia' | 'cyan' | 'amber';
}) {
  const toneStyles: Record<typeof tone, string> = {
    indigo: 'bg-indigo-500/10 text-indigo-600',
    fuchsia: 'bg-fuchsia-500/10 text-fuchsia-600',
    cyan: 'bg-cyan-500/10 text-cyan-600',
    amber: 'bg-amber-500/10 text-amber-700',
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-[color:var(--color-muted-foreground)]">{title}</div>
            <div className="mt-1 text-2xl font-semibold tracking-tight text-[color:var(--color-card-foreground)]">
              {value.toLocaleString()}
            </div>
          </div>
          <div
            className={[
              'flex h-10 w-10 items-center justify-center rounded-xl ring-1 ring-[color:var(--color-border)]',
              toneStyles[tone],
            ].join(' ')}
          >
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ActivityRow({
  Icon,
  title,
  detail,
  meta,
}: {
  Icon: IconType;
  title: string;
  detail: string;
  meta: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-card)] p-4">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 ring-1 ring-[color:var(--color-border)]">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium text-[color:var(--color-card-foreground)]">
          {title}: <span className="font-semibold">{detail}</span>
        </div>
        <div className="mt-1 text-xs text-[color:var(--color-muted-foreground)]">{meta}</div>
      </div>
    </div>
  );
}

