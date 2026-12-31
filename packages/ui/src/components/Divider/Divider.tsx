import type { CSSProperties, HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './Divider.module.scss';

export interface DividerProps extends HTMLAttributes<HTMLElement> {
  orientation?: 'horizontal' | 'vertical';
  /** `line` is a hairline between items; `section` is a thick band between screen sections. */
  variant?: 'line' | 'section';
  /** Space kept clear at both ends, as any CSS length. */
  inset?: string;
}

export function Divider({
  orientation = 'horizontal',
  variant = 'line',
  inset,
  className,
  style,
  ...rest
}: DividerProps) {
  const vertical = orientation === 'vertical';
  return (
    <div
      role="separator"
      aria-orientation={vertical ? 'vertical' : undefined}
      className={cx(
        styles.divider,
        vertical ? styles.vertical : styles.horizontal,
        variant === 'section' && !vertical && styles.section,
        className,
      )}
      style={{ ...(inset ? ({ '--_inset': inset } as CSSProperties) : null), ...style }}
      {...rest}
    />
  );
}
