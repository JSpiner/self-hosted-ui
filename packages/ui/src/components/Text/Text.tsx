import type { CSSProperties, ElementType, HTMLAttributes, Ref } from 'react';
import type { fontWeight, TypographyLevel } from '../../tokens/scale';
import { cx } from '../../utils/cx';
import styles from './Text.module.scss';

const colors = {
  strong: 'var(--shu-color-label-strong)',
  normal: 'var(--shu-color-label-normal)',
  neutral: 'var(--shu-color-label-neutral)',
  alternative: 'var(--shu-color-label-alternative)',
  assistive: 'var(--shu-color-label-assistive)',
  disable: 'var(--shu-color-label-disable)',
  primary: 'var(--shu-color-primary-normal)',
  positive: 'var(--shu-color-status-positive)',
  cautionary: 'var(--shu-color-status-cautionary)',
  negative: 'var(--shu-color-status-negative)',
  inherit: 'inherit',
} as const;

export type TextColor = keyof typeof colors;
export type TextWeight = keyof typeof fontWeight;

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** The element to render. Pick it for meaning (`h2`, `p`, `span`); `level` controls the look. */
  as?: ElementType;
  /** Type scale level: `t1` (largest) to `t7`, or an in-between `st*` step. */
  level?: TypographyLevel;
  weight?: TextWeight;
  color?: TextColor;
  /** Cut to one line with an ellipsis. */
  truncate?: boolean;
  /** Cut to this many lines with an ellipsis. */
  lineClamp?: number;
  ref?: Ref<HTMLElement>;
}

const tightLevels = new Set<TypographyLevel>(['t1', 'st1', 'st2', 'st3', 't2', 'st4', 'st5', 'st6', 't3', 'st7', 't4']);

export function Text({
  as: Component = 'span',
  level = 't5',
  weight = 'regular',
  color = 'normal',
  truncate = false,
  lineClamp,
  className,
  style,
  ...rest
}: TextProps) {
  const vars = {
    '--_size': `var(--shu-typo-${level}-size)`,
    '--_line-height': `var(--shu-typo-${level}-line-height)`,
    '--_weight': `var(--shu-font-weight-${weight})`,
    '--_color': colors[color],
    // Large type is set a little tighter; at body sizes the default spacing reads best.
    ...(tightLevels.has(level) ? { '--_tracking': 'var(--shu-tracking-tight)' } : null),
    ...(lineClamp ? { '--_lines': lineClamp } : null),
  } as CSSProperties;

  return (
    <Component
      className={cx(styles.text, truncate && styles.truncate, lineClamp ? styles.clamp : null, className)}
      style={{ ...vars, ...style }}
      {...rest}
    />
  );
}
