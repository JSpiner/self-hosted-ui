import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './BottomCTA.module.scss';

export interface BottomCTAProps extends HTMLAttributes<HTMLDivElement> {
  /** Pin to the bottom of the viewport. A spacer keeps page content from hiding behind it. */
  fixed?: boolean;
}

/**
 * The main action of a screen, at the bottom edge. Put one `Button size="xl"` in it,
 * or two for a secondary and a primary action. It respects the device's bottom safe area.
 */
export function BottomCTA({ fixed = true, className, ...rest }: BottomCTAProps) {
  return (
    <>
      {fixed && <div className={styles.spacer} aria-hidden="true" />}
      <div className={cx(styles.cta, fixed && styles.fixed, className)} {...rest} />
    </>
  );
}
