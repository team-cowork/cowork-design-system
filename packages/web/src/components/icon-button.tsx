import { type ButtonHTMLAttributes, type Ref } from 'react';

import { tv, type VariantProps } from 'tailwind-variants';

import {
  PIXEL_BUTTON_BASE,
  PIXEL_FILL,
  PIXEL_OUTLINE,
} from '../lib/pixel-button.js';

const iconButton = tv({
  base: PIXEL_BUTTON_BASE,
  variants: {
    size: {
      S: 'size-9 pixel-notch [&_svg]:size-4',
      M: 'size-11 pixel-notch [&_svg]:size-6',
      L: 'size-[52px] pixel-notch [&_svg]:size-6',
    },
    variant: {
      fill: `${PIXEL_FILL} bg-primary text-on-primary enabled:hover:bg-cowork-red-600`,
      border: `${PIXEL_OUTLINE} bg-outline text-on-surface enabled:hover:before:bg-surface-container`,
      clear:
        'bg-transparent text-on-surface enabled:hover:bg-surface-variant disabled:bg-transparent',
    },
  },
  defaultVariants: { size: 'M', variant: 'fill' },
});

export interface IconButtonProps
  extends
    ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButton> {
  'aria-label': string;
  ref?: Ref<HTMLButtonElement>;
}

export function IconButton({
  className,
  size,
  variant,
  type = 'button',
  ref,
  ...props
}: IconButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      className={iconButton({ size, variant, class: className })}
      {...props}
    />
  );
}
