import { type ReactNode } from 'react';

import { tv } from 'tailwind-variants';

const emptyState = tv({
  slots: {
    base: 'flex flex-col items-center justify-center gap-4 border border-dashed border-outline px-6 py-10 text-center pixel-notch',
    icon: 'flex size-14 items-center justify-center bg-surface-variant text-on-surface-variant pixel-notch-lg [&_svg]:size-8',
    text: 'flex max-w-[36ch] flex-col gap-1.5 break-keep',
    title: 'typography-title-small text-on-surface',
    description: 'typography-subtext-large text-on-surface-variant',
    action: 'mt-1',
  },
});

export interface EmptyStateProps {
  /** 작은 아이콘. illustration이 있으면 무시한다. */
  icon?: ReactNode;
  /** 큰 그림. 보통 `<BearIllustration pose="idea" size={128} />`를 넣는다. */
  illustration?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

/** 아직 채워지지 않은 자리. 점선 테두리로 "비어 있는 칸"을 보여준다. */
export function EmptyState({
  icon,
  illustration,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  const styles = emptyState();
  return (
    <div className={styles.base({ class: className })}>
      {illustration ?? (icon && <span className={styles.icon()}>{icon}</span>)}
      <div className={styles.text()}>
        <h3 className={styles.title()}>{title}</h3>
        {description && <p className={styles.description()}>{description}</p>}
      </div>
      {action && <div className={styles.action()}>{action}</div>}
    </div>
  );
}
