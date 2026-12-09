import { type ButtonHTMLAttributes, type Ref } from 'react';

import { tv, type VariantProps } from 'tailwind-variants';

import {
  PIXEL_BUTTON_BASE,
  PIXEL_FILL,
  PIXEL_OUTLINE,
} from '../lib/pixel-button.js';

// 연한 버튼 호버는 바탕에 글자색을 10% 섞는다. 라이트 · 다크 모두에서 살짝 진해진다.
// Tailwind가 소스에서 클래스를 찾을 수 있게 조립하지 않고 그대로 적는다.
const button = tv({
  base: `${PIXEL_BUTTON_BASE} gap-1.5 [&_svg]:size-4`,
  variants: {
    size: {
      S: 'h-9 px-3 typography-label-x-small pixel-notch',
      M: 'h-11 px-4 typography-label-small pixel-notch',
      L: 'h-[52px] px-5 typography-label-medium pixel-notch',
    },
    variant: {
      /** 주요 행동. 아래쪽 키캡 띠가 있다 */
      fill: PIXEL_FILL,
      /** 보조 행동. 연한 바탕 */
      weak: '',
      /** 보조 행동. 흰 바탕 + 계단 테두리 */
      outline: PIXEL_OUTLINE,
    },
    color: { brand: '', neutral: '', danger: '' },
  },
  compoundVariants: [
    {
      variant: 'fill',
      color: 'brand',
      class: 'bg-primary text-on-primary enabled:hover:bg-cowork-red-600',
    },
    {
      variant: 'fill',
      color: 'neutral',
      class:
        'bg-inverse-surface text-inverse-on-surface enabled:hover:opacity-90',
    },
    {
      variant: 'fill',
      color: 'danger',
      class: 'bg-error text-on-error enabled:hover:opacity-90',
    },
    {
      variant: 'weak',
      color: 'brand',
      class:
        'bg-primary-container text-on-primary-container enabled:hover:bg-[color-mix(in_srgb,var(--cowork-semantic-primary)_10%,var(--cowork-semantic-primary-container))]',
    },
    {
      variant: 'weak',
      color: 'neutral',
      class:
        'bg-surface-variant text-on-surface enabled:hover:bg-[color-mix(in_srgb,var(--cowork-semantic-on-surface)_10%,var(--cowork-semantic-surface-variant))]',
    },
    {
      // 브랜드 연한 버튼과 겹치지 않게 바탕 없이 빨간 글자만 쓴다
      variant: 'weak',
      color: 'danger',
      class: 'bg-transparent text-error enabled:hover:bg-error-container',
    },
    {
      variant: 'outline',
      color: 'brand',
      class:
        'bg-primary text-primary enabled:hover:before:bg-primary-container',
    },
    {
      variant: 'outline',
      color: 'neutral',
      class:
        'bg-outline text-on-surface enabled:hover:before:bg-surface-container',
    },
    {
      variant: 'outline',
      color: 'danger',
      class: 'bg-error text-error enabled:hover:before:bg-error-container',
    },
  ],
  defaultVariants: { size: 'M', variant: 'fill', color: 'brand' },
});

export interface ButtonProps
  extends
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'>,
    VariantProps<typeof button> {
  ref?: Ref<HTMLButtonElement>;
}

/** 픽셀 노치 모서리 버튼. 채움 버튼은 누르면 1px 내려가는 키캡처럼 움직인다. */
export function Button({
  className,
  size,
  variant,
  color,
  type = 'button',
  ref,
  ...props
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      className={button({ size, variant, color, class: className })}
      {...props}
    />
  );
}
