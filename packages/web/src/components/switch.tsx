'use client';

import { tv } from 'tailwind-variants';

const switchStyles = tv({
  slots: {
    // 버튼 자체는 깎지 않아 포커스 링이 잘리지 않는다. 노치는 안쪽 트랙과 손잡이에 준다.
    base: 'relative inline-flex h-8 w-[52px] shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40',
    track:
      'absolute inset-0 transition-colors duration-(--cowork-duration-base) ease-cowork-out pixel-notch',
    // 손잡이는 아래쪽 키캡 띠가 있는 픽셀 블록. 넘치듯 미끄러져 멈춘다 (팔로우 스루)
    thumb:
      'absolute top-1 left-1 size-6 bg-white shadow-[inset_0_-2px_0_0_rgb(19_21_42/0.16)] transition-transform duration-(--cowork-duration-base) ease-cowork-overshoot pixel-notch-xs motion-reduce:transition-none',
  },
  variants: {
    checked: {
      true: { track: 'bg-secondary', thumb: 'translate-x-5' },
      false: { track: 'bg-outline', thumb: 'translate-x-0' },
    },
  },
});

export interface SwitchProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}

/** 픽셀 노치 트랙 위를 키캡 모양 손잡이가 미끄러진다. 켜짐은 곰돌이 라벤더. */
export function Switch({
  checked = false,
  onCheckedChange,
  disabled,
  className,
  ...props
}: SwitchProps) {
  const { base, track, thumb } = switchStyles({ checked });
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onCheckedChange?.(!checked)}
      className={base({ class: className })}
      {...props}
    >
      <span className={track()} />
      <span className={thumb()} />
    </button>
  );
}
