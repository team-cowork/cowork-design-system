'use client';

import { type ReactNode, useEffect, useRef } from 'react';

import { tv } from 'tailwind-variants';

import { useScrollLock } from '../lib/use-scroll-lock.js';
import { CloseIcon } from '../icons/close-icon.js';

const modal = tv({
  slots: {
    // dialog(그림자) → frame(계단 테두리) → face(면). clip-path가 box-shadow를 자르므로 그림자는 바깥에 준다.
    base: 'cw-overlay-in m-auto max-h-[85vh] w-[480px] max-w-[calc(100vw-2rem)] flex-col overflow-visible bg-transparent p-0 text-on-surface pixel-shadow backdrop:bg-cowork-neutral-900/45',
    frame: 'flex min-h-0 flex-1 flex-col bg-outline-variant p-px pixel-notch',
    face: 'flex min-h-0 flex-1 flex-col overflow-hidden bg-surface pixel-notch',
    header:
      'flex h-14 shrink-0 items-center justify-between gap-3 border-b border-outline-variant pr-3 pl-5',
    title: 'typography-label-medium text-on-surface',
    close:
      'flex size-8 cursor-pointer items-center justify-center text-on-surface-variant transition-colors pixel-notch-xs hover:bg-surface-variant hover:text-on-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary',
    closeIcon: 'size-4',
    body: 'flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 py-5 [&>*]:shrink-0',
    footer:
      'flex shrink-0 justify-end gap-2 border-t border-outline-variant bg-surface-container px-5 py-3',
  },
  variants: {
    open: {
      true: { base: 'flex' },
      false: { base: 'hidden' },
    },
  },
});

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children?: ReactNode;
  /** 하단 액션 영역 (버튼 등) */
  footer?: ReactNode;
  className?: string;
}

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  className,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const styles = modal({ open });

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useScrollLock(open);

  return (
    <dialog
      ref={ref}
      // React는 `<dialog>`의 `close` 이벤트를 fiber 트리를 따라 위로 전파하므로,
      // 중첩된 Modal이 닫힐 때 바깥 Modal까지 닫히지 않게 자기 dialog의 이벤트만 처리한다.
      onClose={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={styles.base({ class: className })}
    >
      <div className={styles.frame()}>
        <div className={styles.face()}>
          <div className={styles.header()}>
            <h2 className={styles.title()}>{title}</h2>
            <button
              type="button"
              aria-label="닫기"
              onClick={onClose}
              className={styles.close()}
            >
              <CloseIcon className={styles.closeIcon()} />
            </button>
          </div>
          {children && <div className={styles.body()}>{children}</div>}
          {footer && <div className={styles.footer()}>{footer}</div>}
        </div>
      </div>
    </dialog>
  );
}
