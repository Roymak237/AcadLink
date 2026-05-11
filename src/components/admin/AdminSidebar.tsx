'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BellAlertIcon,
  ChartBarIcon,
  DocumentTextIcon,
  FlagIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';

const items = [
  { href: '/admin', label: 'Dashboard', Icon: ChartBarIcon },
  { href: '/admin/notes', label: 'Notes', Icon: DocumentTextIcon },
  { href: '/admin/announcements', label: 'Announcements', Icon: BellAlertIcon },
  { href: '/admin/reports', label: 'Reports', Icon: FlagIcon },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 h-dvh w-72 border-r border-[color:var(--color-border)] bg-[color:var(--color-card)]/70 backdrop-blur">
      <div className="flex h-16 items-center gap-2 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/25 to-fuchsia-500/15 ring-1 ring-[color:var(--color-border)]">
          <ShieldCheckIcon className="h-5 w-5 text-indigo-600" />
        </div>
        <div>
          <div className="text-sm font-semibold tracking-tight text-[color:var(--color-card-foreground)]">
            Admin
          </div>
          <div className="text-xs text-[color:var(--color-muted-foreground)]">Moderation & ops</div>
        </div>
      </div>

      <nav className="px-3 py-4">
        {items.map(({ href, label, Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={[
                'flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors',
                active
                  ? 'bg-indigo-500/10 text-[color:var(--color-card-foreground)] ring-1 ring-indigo-500/15'
                  : 'text-[color:var(--color-muted-foreground)] hover:bg-[color:var(--color-muted)] hover:text-[color:var(--color-card-foreground)]',
              ].join(' ')}
            >
              <Icon className={['h-4 w-4', active ? 'text-indigo-600' : 'text-gray-500'].join(' ')} />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

