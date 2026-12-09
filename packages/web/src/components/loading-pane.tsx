import { tv } from 'tailwind-variants';

import { PixelLoader } from './pixel-loader.js';

const loadingPane = tv({
  slots: {
    // 바깥 면 = 테두리 색, ::before = 1px 안쪽 면 (계단 테두리)
    base: 'relative isolate flex flex-col items-center justify-center gap-3 bg-outline-variant px-6 py-10 pixel-notch before:absolute before:inset-px before:-z-10 before:bg-surface before:pixel-notch',
    label: 'typography-label-small text-on-surface-variant',
  },
});

export interface LoadingPaneProps {
  label?: string;
  className?: string;
}

/** 영역 하나를 불러오는 동안 자리를 지킨다. */
export function LoadingPane({
  label = '불러오는 중…',
  className,
}: LoadingPaneProps) {
  const styles = loadingPane();
  return (
    <div
      role="status"
      aria-live="polite"
      className={styles.base({ class: className })}
    >
      <PixelLoader />
      <p className={styles.label()}>{label}</p>
    </div>
  );
}
