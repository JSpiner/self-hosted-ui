import type { ComponentPropsWithRef } from 'react';
import { cx } from '../../utils/cx';
import styles from './Table.module.scss';

export interface TableProps extends ComponentPropsWithRef<'table'> {
  density?: 'normal' | 'compact';
  /** Rows react to the pointer. Set it when pressing a row opens it; the row still needs its own link or handler. */
  interactive?: boolean;
}

/**
 * Styles a native table. Write ordinary `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` inside.
 * Put `data-align="end"` on number columns and `aria-selected` on the row a side panel shows. Wide tables scroll sideways instead of breaking the page.
 */
export function Table({ density = 'normal', interactive = false, className, ...rest }: TableProps) {
  return (
    <div className={styles.scroll}>
      <table
        className={cx(
          styles.table,
          density === 'compact' && styles.compact,
          interactive && styles.interactive,
          className,
        )}
        {...rest}
      />
    </div>
  );
}
