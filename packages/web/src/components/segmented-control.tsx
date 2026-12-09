'use client';

import { tv } from 'tailwind-variants';

const segmentedControl = tv({
  slots: {
    base: 'inline-flex max-w-full items-center gap-1 overflow-x-auto bg-surface-variant p-1 pixel-notch',
    // 선택된 칸은 아래쪽에 띠가 있는 키캡. 노치가 바깥 링을 자르므로 포커스는 안쪽에 그린다
    option:
      'flex h-full flex-1 cursor-pointer items-center justify-center px-3 typography-label-small whitespace-nowrap transition-[color,background-color,box-shadow] duration-(--cowork-duration-fast) ease-cowork-out pixel-notch-xs focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary',
  },
  variants: {
    size: {
      M: { base: 'h-11' },
      L: { base: 'h-[52px]' },
    },
    selected: {
      true: {
        option:
          'bg-surface text-on-surface shadow-[inset_0_-2px_0_0_var(--cowork-semantic-outline)]',
      },
      false: {
        option: 'font-medium text-on-surface-variant hover:text-on-surface',
      },
    },
  },
  defaultVariants: { size: 'M' },
});

export interface SegmentedControlOption<T extends string> {
  label: string;
  value: T;
}

export interface SegmentedControlProps<T extends string> {
  options: SegmentedControlOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: 'M' | 'L';
  className?: string;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  size = 'M',
  className,
}: SegmentedControlProps<T>) {
  const { base, option: optionClass } = segmentedControl({ size });
  return (
    <div role="group" className={base({ class: className })}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={optionClass({ selected })}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
