import { type ReactNode } from 'react';

import { tv } from 'tailwind-variants';

export type StatusBadgeStatus =
  'planned' | 'inProgress' | 'done' | 'open' | 'closed';

const statusBadge = tv({
  slots: {
    base: 'inline-flex items-center gap-1.5 bg-surface-variant py-1 pr-2.5 pl-2 typography-subtext-small font-semibold whitespace-nowrap text-on-surface pixel-notch',
    dot: 'size-2 shrink-0',
  },
  variants: {
    status: {
      planned: { dot: 'bg-on-surface-variant' },
      inProgress: { dot: 'bg-secondary' },
      done: { dot: 'bg-success' },
      open: { dot: 'bg-success' },
      closed: { dot: 'bg-on-surface-variant' },
    },
  },
});

export interface StatusBadgeProps {
  status: StatusBadgeStatus;
  children: ReactNode;
  className?: string;
}

/** 이슈 · PR 상태. 점 대신 픽셀 한 칸(사각형)으로 색을 보여준다. */
export function StatusBadge({ status, children, className }: StatusBadgeProps) {
  const { base, dot } = statusBadge({ status });
  return (
    <span className={base({ class: className })}>
      <span className={dot()} />
      {children}
    </span>
  );
}
