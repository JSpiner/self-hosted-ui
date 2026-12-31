import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './Collapse.module.scss';

export interface CollapseProps extends HTMLAttributes<HTMLDivElement> {
  open: boolean;
}

/**
 * Expands and collapses its content with a height animation. Closed content is hidden
 * from keyboard and screen readers. Pair it with a button that has `aria-expanded`.
 */
export function Collapse({ open, className, children, ...rest }: CollapseProps) {
  return (
    <div className={cx(styles.collapse, className)} data-open={open ? '' : undefined} {...rest}>
      <div className={styles.inner} inert={!open}>
        {children}
      </div>
    </div>
  );
}
