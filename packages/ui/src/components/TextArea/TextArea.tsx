import type { ComponentPropsWithRef, CSSProperties } from 'react';
import { cx } from '../../utils/cx';
import { useFieldControl } from '../Field/Field';
import styles from './TextArea.module.scss';

export interface TextAreaProps extends ComponentPropsWithRef<'textarea'> {
  invalid?: boolean;
  /** Grow with the content instead of scrolling. `rows` becomes the minimum height. */
  autoGrow?: boolean;
}

/** A multi-line text input. Give it a label with `Field`, or `aria-label`. */
export function TextArea({ invalid, autoGrow = false, rows = 3, className, style, ...rest }: TextAreaProps) {
  const { invalid: isInvalid, ...control } = useFieldControl({ ...rest, invalid });
  return (
    <div
      className={cx(styles.control, className)}
      style={style}
      data-invalid={isInvalid ? '' : undefined}
      data-disabled={control.disabled ? '' : undefined}
    >
      <textarea
        {...rest}
        {...control}
        rows={rows}
        className={cx(styles.textarea, autoGrow && styles.autoGrow)}
        style={autoGrow ? ({ '--_rows': rows } as CSSProperties) : undefined}
      />
    </div>
  );
}
