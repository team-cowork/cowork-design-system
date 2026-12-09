import { tv, type VariantProps } from 'tailwind-variants';

const counter = tv({
  base: 'inline-grid h-[18px] min-w-5 shrink-0 place-items-center px-1.5 typography-subtext-small leading-none font-bold tabular-nums pixel-notch',
  variants: {
    tone: {
      brand: 'bg-primary text-on-primary',
      neutral: 'bg-surface-variant text-on-surface-variant',
      bear: 'bg-secondary text-on-secondary',
    },
  },
  defaultVariants: { tone: 'brand' },
});

export interface CounterProps extends VariantProps<typeof counter> {
  value: number;
  /** 이 값을 넘으면 `99+`처럼 줄여 쓴다 */
  max?: number;
  /** 스크린리더용 설명. 예: "안 읽은 메시지" */
  label?: string;
  className?: string;
}

/** 안 읽은 수 · 알림 수 같은 숫자 배지. 숫자는 또렷하게 읽혀야 해서 본문 서체로 쓰고, 모서리만 픽셀 노치로 깎는다. */
export function Counter({
  value,
  max = 99,
  label,
  tone,
  className,
}: CounterProps) {
  const text = value > max ? `${max}+` : String(value);
  return (
    <span
      className={counter({ tone, class: className })}
      aria-label={label ? `${label} ${value}개` : undefined}
    >
      {text}
    </span>
  );
}
