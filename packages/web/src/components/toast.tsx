import { type ReactNode } from 'react';

import { tv } from 'tailwind-variants';

const toast = tv({
  slots: {
    // 그림자는 바깥, 계단 모서리는 안쪽 (clip-path가 box-shadow를 자르기 때문)
    base: 'cw-toast-in inline-flex pixel-shadow',
    face: 'inline-flex items-center gap-3 bg-inverse-surface py-3 pr-[18px] pl-4 text-inverse-on-surface pixel-notch',
    icon: 'flex shrink-0 [&>svg:not(.cw-bear)]:size-4',
    message: 'typography-label-small',
    action: 'ml-2 shrink-0',
  },
});

export interface ToastProps {
  message: string;
  /** 아이콘. 완료 축하처럼 감정이 필요한 순간에는 BearIllustration(32)을 넣는다. */
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

/** 아래에서 살짝 넘치듯 올라와 멈춘다 (팔로우 스루). */
export function Toast({ message, icon, action, className }: ToastProps) {
  const styles = toast();
  return (
    <div role="status" className={styles.base({ class: className })}>
      <div className={styles.face()}>
        {icon && <span className={styles.icon()}>{icon}</span>}
        <span className={styles.message()}>{message}</span>
        {action && <span className={styles.action()}>{action}</span>}
      </div>
    </div>
  );
}
