import { tv } from 'tailwind-variants';

const progressBlocks = tv({
  slots: {
    base: 'flex w-full items-center gap-[3px]',
    block: 'h-3 max-w-[34px] min-w-1.5 flex-1',
  },
  variants: {
    state: {
      done: { block: 'bg-success' },
      inProgress: { block: 'bg-secondary' },
      todo: {
        block:
          'bg-surface-variant shadow-[inset_0_0_0_1px_var(--cowork-semantic-outline-variant)]',
      },
    },
  },
});

export interface ProgressBlocksProps {
  /** 전체 항목 수 (블록 수) */
  total: number;
  done: number;
  inProgress?: number;
  /** 스크린리더용 설명. 기본은 "7개 중 2개 완료" */
  label?: string;
  className?: string;
}

/** 이슈 한 개당 한 칸인 픽셀 진행률. 완료는 초록, 진행 중은 라벤더, 남은 일은 빈 칸. */
export function ProgressBlocks({
  total,
  done,
  inProgress = 0,
  label,
  className,
}: ProgressBlocksProps) {
  const { base } = progressBlocks();
  return (
    <div
      role="img"
      aria-label={label ?? `${total}개 중 ${done}개 완료`}
      className={base({ class: className })}
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={progressBlocks({
            state:
              i < done ? 'done' : i < done + inProgress ? 'inProgress' : 'todo',
          }).block()}
        />
      ))}
    </div>
  );
}
