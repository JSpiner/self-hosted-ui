import type { ComponentPropsWithRef, ElementType } from 'react';
import { cx } from '../../utils/cx';
import styles from './Card.module.scss';

export interface CardProps extends ComponentPropsWithRef<'div'> {
  /** The element to render, such as `section` or `li`. */
  as?: ElementType;
  /** `none` is for content that brings its own edges, such as a `Table` or a list of rows. */
  padding?: 'none' | 'md' | 'lg';
  /** `flat` is a tinted panel with no edge, for a quiet summary that should not read as a box. */
  variant?: 'outline' | 'flat';
}

/**
 * A hairline box on the page: one list, one form, one object. It has no shadow.
 * It holds a whole piece of work, not a single number or sentence.
 */
export function Card({ as: Tag = 'div', padding = 'lg', variant = 'outline', className, ...rest }: CardProps) {
  return <Tag className={cx(styles.card, styles[variant], styles[`padding-${padding}`], className)} {...rest} />;
}
