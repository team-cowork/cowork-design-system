import { type ButtonHTMLAttributes, type ReactNode } from 'react';

import { tv } from 'tailwind-variants';

const optionCard = tv({
  slots: {
    // 바깥 면 = 테두리 색, ::before = 1px 안쪽 면 (계단 테두리). 포커스는 안쪽에 그린다
    base: 'relative isolate flex w-full cursor-pointer items-center gap-2.5 px-3 py-2.5 text-left transition-colors duration-(--cowork-duration-fast) ease-cowork-out pixel-notch before:absolute before:inset-px before:-z-10 before:transition-colors before:pixel-notch focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary',
    icon: 'flex size-9 shrink-0 items-center justify-center transition-colors duration-(--cowork-duration-fast) pixel-notch-md [&_svg]:size-4',
    text: 'flex min-w-0 flex-col gap-0.5',
    label: 'typography-label-small text-on-surface',
    description: 'typography-subtext-small text-on-surface-variant',
  },
  variants: {
    selected: {
      true: {
        base: 'bg-secondary before:bg-secondary-container',
        icon: 'bg-secondary text-on-secondary',
      },
      false: {
        base: 'bg-outline-variant before:bg-surface hover:bg-outline',
        icon: 'bg-surface-variant text-on-surface-variant',
      },
    },
  },
});

export interface OptionCardProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'title'
> {
  label: string;
  description?: string;
  icon?: ReactNode;
  selected?: boolean;
}

export function OptionCard({
  label,
  description,
  icon,
  selected = false,
  className,
  type = 'button',
  ...props
}: OptionCardProps) {
  const styles = optionCard({ selected });
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={styles.base({ class: className })}
      {...props}
    >
      {icon && <span className={styles.icon()}>{icon}</span>}
      <span className={styles.text()}>
        <span className={styles.label()}>{label}</span>
        {description && (
          <span className={styles.description()}>{description}</span>
        )}
      </span>
    </button>
  );
}
