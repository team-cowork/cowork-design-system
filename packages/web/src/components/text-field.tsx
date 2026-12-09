'use client';

import { type InputHTMLAttributes, type Ref, useId } from 'react';

import { tv } from 'tailwind-variants';

import {
  FIELD_FACE,
  FIELD_FACE_INVALID,
  FIELD_FACE_VALID,
  FIELD_FRAME,
  FIELD_FRAME_INVALID,
  FIELD_FRAME_VALID,
} from '../lib/pixel-frame.js';

const textField = tv({
  slots: {
    base: 'flex flex-col gap-2',
    label: 'typography-label-x-small text-on-surface-variant',
    frame: FIELD_FRAME,
    input: `${FIELD_FACE} h-[46px]`,
    error: 'typography-subtext-medium text-error',
  },
  variants: {
    invalid: {
      true: { frame: FIELD_FRAME_INVALID, input: FIELD_FACE_INVALID },
      false: { frame: FIELD_FRAME_VALID, input: FIELD_FACE_VALID },
    },
  },
});

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  ref?: Ref<HTMLInputElement>;
}

/** 2px 계단 모서리 입력창. 포커스하면 테두리가 빨강으로 바뀌고 안쪽에 연한 링이 생긴다. */
export function TextField({
  className,
  label,
  error,
  id,
  disabled,
  ref,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const styles = textField({ invalid: Boolean(error) });

  return (
    <div className={styles.base({ class: className })}>
      {label && (
        <label htmlFor={inputId} className={styles.label()}>
          {label}
        </label>
      )}
      <span className={styles.frame()}>
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={styles.input()}
          {...props}
        />
      </span>
      {error && (
        <p id={errorId} className={styles.error()}>
          {error}
        </p>
      )}
    </div>
  );
}
