import type { ComponentPropsWithRef, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './TextButton.module.scss';

export interface TextButtonProps extends ComponentPropsWithRef<'button'> {
  color?: 'primary' | 'neutral' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  underline?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
}

/** A low-emphasis action that reads as text: "더 보기", "취소", inline links to actions. */
export function TextButton({
  color = 'primary',
  size = 'md',
  underline = false,
  leading,
  trailing,
  className,
  children,
  type = 'button',
  ...rest
}: TextButtonProps) {
  return (
    <button
      type={type}
      className={cx(styles.button, styles[color], styles[size], underline && styles.underline, className)}
      {...rest}
    >
      {leading != null && <span className={styles.icon}>{leading}</span>}
      {children}
      {trailing != null && <span className={styles.icon}>{trailing}</span>}
    </button>
  );
}
