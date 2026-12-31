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
export function Badge({ variant = 'weak', color = 'blue', size = 'md', className, style, ...rest }: BadgeProps) {
  return (
    <span
      className={cx(styles.badge, styles[size], className)}
      style={{ ...(colorVars(variant, color) as CSSProperties), ...style }}
      {...rest}
    />
  );
}
