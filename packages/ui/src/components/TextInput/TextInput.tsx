import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { useFieldControl } from '../Field/Field';
import styles from './TextInput.module.scss';

export interface TextInputProps extends Omit<ComponentPropsWithRef<'input'>, 'size'> {
  /** `box` is a framed field; `line` is an underline, for large single-question screens. */
  variant?: 'box' | 'line';
  /** `sm` (28px) fits toolbars and table headers; `lg` (44px) is the touch size. */
  size?: 'sm' | 'md' | 'lg';
  /** Marks the value as wrong. Inside a `Field` with an `error` this is set for you. */
  invalid?: boolean;
  /** Content before the text, such as an icon or a unit. */
  leading?: ReactNode;
  /** Content after the text, such as a clear button or a unit. */
  trailing?: ReactNode;
  /** `className` and `style` apply to the frame; use these for the `input` element itself. */
  inputClassName?: string;
  inputStyle?: CSSProperties;
}

/** A single-line text input. Give it a label with `Field`, or `aria-label`. */
export function TextInput({
  variant = 'box',
  size = 'md',
  invalid,
  leading,
  trailing,
  className,
  style,
  inputClassName,
  inputStyle,
  type = 'text',
  ...rest
}: TextInputProps) {
  const { invalid: isInvalid, ...control } = useFieldControl({ ...rest, invalid });
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: a pointer shortcut only; the input itself is what the keyboard reaches.
    <div
      className={cx(styles.control, styles[size], variant !== 'box' && styles[variant], className)}
      style={style}
      data-invalid={isInvalid ? '' : undefined}
      data-disabled={control.disabled ? '' : undefined}
      // The frame looks like the input, so pressing its padding or a unit focuses the input.
      onMouseDown={(event) => {
        if ((event.target as HTMLElement).closest('input, button, a')) return;
        event.preventDefault();
        event.currentTarget.querySelector('input')?.focus();
      }}
    >
      {leading != null && <span className={styles.slot}>{leading}</span>}
      <input {...rest} {...control} type={type} className={cx(styles.input, inputClassName)} style={inputStyle} />
      {trailing != null && <span className={styles.slot}>{trailing}</span>}
    </div>
  );
}
