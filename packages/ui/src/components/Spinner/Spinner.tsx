import type { CSSProperties, HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './Spinner.module.scss';

const sizes = { sm: '1rem', md: '1.5rem', lg: '2rem' } as const;

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: keyof typeof sizes;
  /** Announced to screen readers. Pass `null` when nearby text already says what is loading. */
  label?: string | null;
}

/** An indeterminate loading indicator. It takes the current text colour. */
export function Spinner({ size = 'md', label = '불러오는 중', className, style, ...rest }: SpinnerProps) {
  return (
    <span role={label ? 'status' : undefined} {...rest}>
      <span
        aria-hidden="true"
        className={cx(styles.spinner, className)}
        style={{ '--_size': sizes[size], ...style } as CSSProperties}
      />
      {label && <span className={styles.label}>{label}</span>}
    </span>
  );
}
