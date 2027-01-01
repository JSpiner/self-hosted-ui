import type { CSSProperties, HTMLAttributes } from 'react';
import type { ChromaticFamily } from '../../tokens/palette';
import { cx } from '../../utils/cx';
import styles from './Badge.module.scss';

export type BadgeColor = ChromaticFamily | 'grey';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** `weak` is a tinted background; `fill` is solid and should be used sparingly. */
  variant?: 'weak' | 'fill';
  color?: BadgeColor;
  size?: 'sm' | 'md' | 'lg';
  /** Shows the colour as a dot on a neutral pill. Use it when a whole column carries a state. */
  dot?: boolean;
}

function colorVars(variant: 'weak' | 'fill', color: BadgeColor) {
  if (color === 'grey') {
    return variant === 'weak'
      ? { '--_bg': 'var(--shu-color-fill-normal)', '--_fg': 'var(--shu-color-label-neutral)' }
      : { '--_bg': 'var(--shu-color-inverse-background)', '--_fg': 'var(--shu-color-inverse-label)' };
  }
  if (variant === 'weak') {
    return {
      '--_bg': `var(--shu-color-accent-${color}-background)`,
      '--_fg': `var(--shu-color-accent-${color}-foreground)`,
    };
  }
  return {
    '--_bg': `var(--shu-color-${color}-500)`,
    // White does not have enough contrast on yellow.
    '--_fg': color === 'yellow' ? 'var(--shu-color-static-black)' : 'var(--shu-color-static-white)',
  };
}

/** A short status or category label. Not interactive. */
export function Badge({
  variant = 'weak',
  color = 'blue',
  size = 'md',
  dot = false,
  className,
  style,
  ...rest
}: BadgeProps) {
  const vars = dot
    ? {
        '--_bg': 'var(--shu-color-fill-normal)',
        '--_fg': 'var(--shu-color-label-normal)',
        '--_dot': color === 'grey' ? 'var(--shu-color-label-assistive)' : `var(--shu-color-${color}-500)`,
      }
    : colorVars(variant, color);
  return (
    <span
      className={cx(styles.badge, styles[size], dot && styles.dot, className)}
      style={{ ...(vars as CSSProperties), ...style }}
      {...rest}
    />
  );
}
