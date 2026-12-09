'use client';

import { type ReactNode, useEffect, useRef } from 'react';

import { tv } from 'tailwind-variants';

import { AlertIcon } from '../icons/alert-icon.js';
import { useScrollLock } from '../lib/use-scroll-lock.js';

const dialog = tv({
  slots: {
    // dialog(그림자) → frame(계단 테두리) → body(면). clip-path가 box-shadow를 자르므로 그림자는 바깥에 준다.
    base: 'cw-overlay-in m-auto w-[400px] max-w-[calc(100vw-2rem)] overflow-visible bg-transparent p-0 text-on-surface pixel-shadow backdrop:bg-cowork-neutral-900/45',
    frame: 'bg-outline-variant p-px pixel-notch',
    body: 'flex flex-col gap-5 bg-surface p-6 pixel-notch',
    head: 'flex flex-col gap-3',
    icon: 'flex size-10 items-center justify-center pixel-notch-md [&_svg]:size-6',
    text: 'flex flex-col gap-1.5 break-keep',
    title: 'typography-title-small text-on-surface',
    description: 'typography-subtext-large text-on-surface-variant',
    actions: 'flex justify-end gap-2',
  },
  variants: {
    tone: {
      default: { icon: 'bg-surface-variant text-on-surface-variant' },
      danger: { icon: 'bg-error-container text-error' },
    },
  },
  defaultVariants: { tone: 'default' },
});

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  /** 제목 위 아이콘 타일. danger면 생략해도 경고 아이콘이 들어간다. */
  icon?: ReactNode;
  /** danger: 삭제 · 아카이브처럼 되돌리기 어려운 확인. 빨간 면 대신 아이콘 타일로만 알린다. */
  tone?: 'default' | 'danger';
  children?: ReactNode;
  className?: string;
  /** false면 바깥 클릭과 ESC로 닫히지 않고, 안의 버튼으로만 닫을 수 있다. */
  dismissible?: boolean;
}

/** 확인 다이얼로그. 열릴 때 아래에서 살짝 올라온다(슬로우 아웃). */
export function Dialog({
  open,
  onClose,
  title,
  description,
  icon,
  tone = 'default',
  children,
  className,
  dismissible = true,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const styles = dialog({ tone });
  const tileIcon = icon ?? (tone === 'danger' ? <AlertIcon /> : null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  useScrollLock(open);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={(e) => {
        if (!dismissible) e.preventDefault();
      }}
      onClick={(e) => {
        if (dismissible && e.target === ref.current) onClose();
      }}
      className={styles.base({ class: className })}
    >
      <div className={styles.frame()}>
        <div className={styles.body()}>
          <div className={styles.head()}>
            {tileIcon && <span className={styles.icon()}>{tileIcon}</span>}
            <div className={styles.text()}>
              <h2 className={styles.title()}>{title}</h2>
              {description && (
                <p className={styles.description()}>{description}</p>
              )}
            </div>
          </div>
          {children && <div className={styles.actions()}>{children}</div>}
        </div>
      </div>
    </dialog>
  );
}
