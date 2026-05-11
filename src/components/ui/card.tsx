import type { ReactNode } from 'react';

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={[
        'rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-card)] shadow-sm backdrop-blur',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={['px-6 pt-6', className].filter(Boolean).join(' ')}>{children}</div>
  );
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={[
        'text-base font-semibold tracking-tight text-[color:var(--color-card-foreground)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </h2>
  );
}

export function CardDescription({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={['mt-1 text-sm text-[color:var(--color-muted-foreground)]', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </p>
  );
}

export function CardContent({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={['px-6 pb-6', className].filter(Boolean).join(' ')}>{children}</div>
  );
}

