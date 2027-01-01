import type { ComponentPropsWithRef, ReactNode } from 'react';
import styles from './Button.module.scss';

export type ButtonVariant = 'fill' | 'weak' | 'outline';
export type ButtonColor = 'primary' | 'neutral' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  /** `fill` is the one main action; `outline` is the second action beside it; `weak` is a tinted button for several low-key actions in a row. */
  variant?: ButtonVariant;
  /** `danger` is for actions that cannot be undone. */
  color?: ButtonColor;
  /** `md` (32px) is the desktop default, `sm` (28px) goes inside rows, `lg` (44px) is for touch screens, `xl` (52px) for the mobile bottom action. */
  size?: ButtonSize;
  /** Stretch to the width of the container. */
  fullWidth?: boolean;
  /** Shows a spinner and blocks clicks, while keeping the button's width and focus. */
  loading?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
}

export function Button({
  variant = 'fill',
  color = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  leading,
  trailing,
  className,
  children,
  type = 'button',
  disabled,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = [
    styles.button,
    styles[variant],
    styles[color],
    styles[size],
    fullWidth && styles.fullWidth,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      {...rest}
      type={type}
      className={classes}
      disabled={disabled}
      // A loading button stays focusable so focus is not lost mid-submit; it only ignores clicks.
      aria-disabled={loading || rest['aria-disabled']}
      aria-busy={loading || undefined}
      data-loading={loading ? '' : undefined}
      onClick={loading ? (event) => event.preventDefault() : onClick}
    >
      {leading != null && <span className={styles.icon}>{leading}</span>}
      <span className={styles.label}>{children}</span>
      {trailing != null && <span className={styles.icon}>{trailing}</span>}
      {loading && <span className={styles.spinner} aria-hidden="true" />}
    </button>
  );
}
