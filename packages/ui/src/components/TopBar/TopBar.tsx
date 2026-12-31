import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './TopBar.module.scss';

export interface TopBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Centred screen title. */
  title?: ReactNode;
  /** Left side: usually a back `IconButton`. */
  leading?: ReactNode;
  /** Right side: up to two actions. */
  trailing?: ReactNode;
  /** Stay at the top while the page scrolls. */
  sticky?: boolean;
}

/** The bar at the top of a screen: navigation on the left, title in the centre, actions on the right. */
export function TopBar({ title, leading, trailing, sticky = true, className, ...rest }: TopBarProps) {
  return (
    <header className={cx(styles.bar, sticky && styles.sticky, className)} {...rest}>
      <div className={styles.leading}>{leading}</div>
      {title != null ? <h1 className={styles.title}>{title}</h1> : <span />}
      <div className={styles.trailing}>{trailing}</div>
    </header>
  );
}
