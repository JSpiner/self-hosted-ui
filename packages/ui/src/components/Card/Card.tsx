import type { ComponentPropsWithRef, ElementType } from 'react';
import { cx } from '../../utils/cx';
import styles from './Card.module.scss';

export interface CardProps extends ComponentPropsWithRef<'div'> {
  /** The element to render, such as `section` or `li`. */
  as?: ElementType;
  /** `none` is for content that brings its own edges, such as a `Table` or a list of rows. */
  padding?: 'none' | 'md' | 'lg';
  /** `flat` is a tinted panel with no edge, for a group inside another card or a quiet summary. */
  variant?: 'paper' | 'flat';
}

/**
 * A sheet of paper on the canvas (`--shu-color-background-alternative`): one list, one form, one object.
 * It holds a whole piece of work, not a single number or sentence.
 */
export function Card({ as: Tag = 'div', padding = 'lg', variant = 'paper', className, ...rest }: CardProps) {
  return <Tag className={cx(styles.card, styles[variant], styles[`padding-${padding}`], className)} {...rest} />;
}
