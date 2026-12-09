/*
 * 픽셀 버튼 공통 스타일. Button과 IconButton이 함께 쓴다.
 *
 * - 둥근 모서리 대신 픽셀 노치(계단 모서리)로 깎는다.
 * - 채움 버튼은 아래쪽에 어두운 띠를 깔아 키캡처럼 보이고, 누르면 1px 내려가며 띠가 얇아진다
 *   (스쿼시 · 타이밍: 누를 때 80ms, 놓을 때 140ms).
 * - clip-path가 바깥 링을 자르므로 포커스는 안쪽 테두리로 그린다.
 * - outline 변형은 버튼 바탕을 테두리 색으로 칠하고, 1px 안쪽 ::before를 같은 노치로 덮어 계단 테두리를 만든다.
 */
export const PIXEL_BUTTON_BASE =
  'relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap select-none transition-[background-color,color,translate,box-shadow] duration-(--cowork-duration-fast) ease-cowork-out focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current active:translate-y-px active:duration-(--cowork-duration-instant) disabled:cursor-not-allowed disabled:bg-surface-variant disabled:text-on-surface-variant/50 disabled:shadow-none disabled:before:hidden disabled:active:translate-y-0 motion-reduce:active:translate-y-0 [&_svg]:shrink-0';

/** 채움: 아래쪽 키캡 띠 */
export const PIXEL_FILL =
  'shadow-[inset_0_-3px_0_0_rgb(0_0_0/0.18)] active:shadow-[inset_0_-1px_0_0_rgb(0_0_0/0.18)]';

/** 계단 테두리용 안쪽 면. 바탕색(=테두리 색)은 각 색 조합에서 정한다 */
export const PIXEL_OUTLINE =
  'before:absolute before:inset-px before:-z-10 before:pixel-notch before:bg-surface';
