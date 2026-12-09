/*
 * 픽셀 노치 테두리 프레임. 2px 계단 모서리에 1px 테두리를 그린다.
 *
 * clip-path로 깎으면 border의 모서리가 끊기므로, 바깥 면(frame)을 테두리 색으로 칠하고
 * 1px 안쪽 면(face)을 같은 2px로 깎아 덮는다. 안쪽을 덜 깎으면 모서리 대각선 칸이 비어 테두리가 끊긴다.
 * 그림자가 필요하면 frame의 부모에 `pixel-shadow`를 준다 (clip-path가 box-shadow를 자르기 때문).
 */
export const PIXEL_FRAME = 'pixel-notch p-px';
export const PIXEL_FACE = 'pixel-notch';

/** 입력창 프레임. 테두리 색만 상태에 따라 바뀐다 */
export const FIELD_FRAME = `block ${PIXEL_FRAME} transition-colors duration-(--cowork-duration-fast) ease-cowork-out has-[:disabled]:opacity-40`;
export const FIELD_FRAME_VALID =
  'bg-outline not-focus-within:hover:bg-on-surface-variant/60 focus-within:bg-primary';
export const FIELD_FRAME_INVALID = 'bg-error';

/** 입력창 안쪽 면. 포커스는 안쪽 2px 링으로 보여준다 */
export const FIELD_FACE = `block w-full ${PIXEL_FACE} border-0 bg-surface px-4 typography-subtext-large text-on-surface outline-none transition-shadow duration-(--cowork-duration-fast) ease-cowork-out placeholder:text-on-surface-variant disabled:cursor-not-allowed`;
export const FIELD_FACE_VALID =
  'focus:shadow-[inset_0_0_0_2px_var(--cowork-semantic-primary-container)]';
export const FIELD_FACE_INVALID =
  'focus:shadow-[inset_0_0_0_2px_var(--cowork-semantic-error-container)]';
