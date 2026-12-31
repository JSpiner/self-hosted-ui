import type { CSSProperties, HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './Skeleton.module.scss';

type Length = number | string;
const length = (value: Length | undefined) => (typeof value === 'number' ? `${value}px` : value);

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /** `text` sizes itself to the surrounding font; `rect` and `circle` take explicit sizes. */
  variant?: 'text' | 'rect' | 'circle';
  /** Number is px. */
  width?: Length;
  height?: Length;
  radius?: Length;
}

/** A placeholder shaped like the content that is loading. Hidden from screen readers. */
export function Skeleton({ variant = 'rect', width, height, radius, className, style, ...rest }: SkeletonProps) {
  const size = variant === 'circle' ? (width ?? height) : undefined;
  const vars = {
    '--_width': length(size ?? width),
    '--_height': length(size ?? height),
    '--_radius': length(radius),
  } as CSSProperties;
  return (
    <span
      aria-hidden="true"
      className={cx(
        styles.skeleton,
        variant === 'text' && styles.text,
        variant === 'circle' && styles.circle,
        className,
      )}
      style={{ ...vars, ...style }}
      {...rest}
    />
  );
}
