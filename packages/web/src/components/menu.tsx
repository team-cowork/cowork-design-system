import { type ReactNode } from 'react';

import { tv } from 'tailwind-variants';

// 그림자(바깥) → 계단 테두리(가운데) → 면(안쪽). clip-path가 box-shadow를 자르므로 그림자는 바깥에 준다.
const menu = tv({
  slots: {
    base: 'min-w-[220px] pixel-shadow',
    frame: 'bg-outline-variant p-px pixel-notch',
    face: 'flex flex-col gap-0.5 bg-surface-container-low p-1.5 pixel-notch',
  },
});

const menuSeparator = tv({ base: 'my-1 h-px bg-outline-variant' });

export interface MenuProps {
  children: ReactNode;
  className?: string;
  /** 여는 버튼의 aria-controls가 가리킬 id */
  id?: string;
  'aria-label'?: string;
  role?: 'menu' | 'group';
}

/** 드롭다운·컨텍스트 메뉴 팝오버 컨테이너. MenuItem을 자식으로 담는다. */
export function Menu({ children, className, ...props }: MenuProps) {
  const styles = menu();
  return (
    <div role="menu" {...props} className={styles.base({ class: className })}>
      <div className={styles.frame()}>
        <div className={styles.face()}>{children}</div>
      </div>
    </div>
  );
}

export interface MenuSeparatorProps {
  className?: string;
}

export function MenuSeparator({ className }: MenuSeparatorProps) {
  return (
    <div role="separator" className={menuSeparator({ class: className })} />
  );
}

export function MenuBackdrop({ onClick }: { onClick: () => void }) {
  return <div aria-hidden className="fixed inset-0 z-40" onClick={onClick} />;
}
