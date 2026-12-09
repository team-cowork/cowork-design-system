import { type ReactNode } from 'react';

import { tv } from 'tailwind-variants';

import { AlertIcon } from '../icons/alert-icon.js';

const errorState = tv({
  slots: {
    // 바깥 면 = 테두리 색, ::before = 1px 안쪽 면 (계단 테두리)
    base: 'relative isolate flex flex-col items-center justify-center gap-4 bg-outline-variant px-6 py-10 text-center pixel-notch before:absolute before:inset-px before:-z-10 before:bg-surface before:pixel-notch',
    icon: 'flex size-14 items-center justify-center bg-error-container text-error pixel-notch-lg [&_svg]:size-8',
    text: 'flex max-w-[36ch] flex-col items-center gap-1.5 break-keep',
    code: 'typography-label-x-small font-bold tracking-[0.08em] text-error tabular-nums',
    title: 'typography-title-small text-on-surface',
    description: 'typography-subtext-large text-on-surface-variant',
    action: 'mt-1 flex gap-2',
  },
});

export interface ErrorStateProps {
  title: string;
  description?: string;
  /** 제목 위에 작게 보이는 오류 코드. 예: `404`, `ERROR 503` */
  code?: string;
  /** 기본은 경고 아이콘 */
  icon?: ReactNode;
  /** 재시도 같은 액션. 빨강이 아이콘에 이미 있으니 중립색 버튼을 권장한다. */
  action?: ReactNode;
  className?: string;
}

/** 불러오기 실패 같은 오류. 빨강은 아이콘 타일 하나에만 쓴다. */
export function ErrorState({
  title,
  description,
  code,
  icon = <AlertIcon />,
  action,
  className,
}: ErrorStateProps) {
  const styles = errorState();
  return (
    <div role="alert" className={styles.base({ class: className })}>
      <span className={styles.icon()}>{icon}</span>
      <div className={styles.text()}>
        {code && <span className={styles.code()}>{code}</span>}
        <h3 className={styles.title()}>{title}</h3>
        {description && <p className={styles.description()}>{description}</p>}
      </div>
      {action && <div className={styles.action()}>{action}</div>}
    </div>
  );
}
