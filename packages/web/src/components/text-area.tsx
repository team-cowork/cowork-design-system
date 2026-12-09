'use client';

import { type Ref, type TextareaHTMLAttributes, useId } from 'react';

import { tv } from 'tailwind-variants';

import {
  FIELD_FACE,
  FIELD_FACE_INVALID,
  FIELD_FACE_VALID,
  FIELD_FRAME,
  FIELD_FRAME_INVALID,
  FIELD_FRAME_VALID,
} from '../lib/pixel-frame.js';

const textArea = tv({
  slots: {
    base: 'flex flex-col gap-2',
    label: 'typography-label-x-small text-on-surface-variant',
    frame: FIELD_FRAME,
    // 웹에서는 손잡이로 크기를 바꾸지 않는다
    input: `${FIELD_FACE} min-h-[122px] resize-none py-[13px]`,
    error: 'typography-subtext-medium text-error',
  },
  variants: {
    invalid: {
      true: { frame: FIELD_FRAME_INVALID, input: FIELD_FACE_INVALID },
      false: { frame: FIELD_FRAME_VALID, input: FIELD_FACE_VALID },
    },
  },
});

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  ref?: Ref<HTMLTextAreaElement>;
}

export function TextArea({
  className,
  label,
  error,
  id,
  disabled,
  ref,
  ...props
}: TextAreaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const errorId = `${textareaId}-error`;
  const styles = textArea({ invalid: Boolean(error) });

  return (
    <div className={styles.base({ class: className })}>
      {label && (
        <label htmlFor={textareaId} className={styles.label()}>
          {label}
        </label>
      )}
      <span className={styles.frame()}>
        <textarea
          ref={ref}
          id={textareaId}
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
