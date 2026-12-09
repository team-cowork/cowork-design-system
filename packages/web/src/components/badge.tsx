import { type ReactNode } from 'react';

import { tv, type VariantProps } from 'tailwind-variants';

const badge = tv({
  base: 'inline-flex h-[22px] items-center gap-1 px-2 typography-subtext-small font-semibold whitespace-nowrap pixel-notch [&_svg]:size-4',
  variants: {
    color: {
      neutral: 'bg-surface-variant text-on-surface-variant',
      brand: 'bg-primary-container text-on-primary-container',
      bear: 'bg-secondary-container text-on-secondary-container',
      /** @deprecated 0.2.0부터 bear와 같다. 다음 마이너에서 지운다. */
      blue: 'bg-secondary-container text-on-secondary-container',
      green: 'bg-success-container text-on-success-container',
      amber: 'bg-warning-container text-on-warning-container',
      red: 'bg-error-container text-on-error-container',
    },
  },
  defaultVariants: { color: 'neutral' },
});

export interface BadgeProps extends VariantProps<typeof badge> {
  children: ReactNode;
  className?: string;
}

/** 태그 · 라벨. 모서리를 픽셀 노치로 깎는다. */
export function Badge({ children, color, className }: BadgeProps) {
  return <span className={badge({ color, class: className })}>{children}</span>;
}
