import { type ReactNode, type SVGProps } from 'react';

export interface IconProps extends SVGProps<SVGSVGElement> {
  /**
   * width/height를 동시에 지정 (기본 24).
   * 16 그리드 픽셀 아이콘이라 16·24·32처럼 8의 배수에서만 칸이 또렷하다.
   */
  size?: number;
}

/** 공통 SVG 래퍼. 16 그리드 픽셀 아이콘을 한 가지 색(currentColor)으로 채운다. */
export function Icon({
  size = 24,
  children,
  ...props
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}
