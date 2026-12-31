import type { ComponentPropsWithRef } from 'react';
import { cx } from '../../utils/cx';
import styles from './Table.module.scss';

export interface TableProps extends ComponentPropsWithRef<'table'> {
  density?: 'normal' | 'compact';
}

/**
 * Styles a native table. Write ordinary `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` inside.
 * Put `data-align="end"` on number columns. Wide tables scroll sideways instead of breaking the page.
 */
export function Table({ density = 'normal', className, ...rest }: TableProps) {
  return (
    <div className={styles.scroll}>
      <table className={cx(styles.table, density === 'compact' && styles.compact, className)} {...rest} />
    </div>
  );
}
