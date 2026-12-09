export interface PixelLoaderProps {
  /** md: 패널 · 화면(블록 8px), sm: 버튼 · 줄 안(블록 4px) */
  size?: 'sm' | 'md';
  /** 스크린리더용. 옆에 같은 문구가 있으면 생략한다. */
  label?: string;
  className?: string;
}

/** 픽셀 블록 네 칸이 왼쪽부터 한 칸씩 켜지는 로딩 표시. */
export function PixelLoader({
  size = 'md',
  label,
  className,
}: PixelLoaderProps) {
  return (
    <span
      role={label ? 'status' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={[
        'cw-pixel-loader',
        size === 'sm' && 'cw-pixel-loader--sm',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}
