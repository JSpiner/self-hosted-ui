import type { ComponentPropsWithRef } from 'react';
import { cx } from '../../utils/cx';
import styles from './Switch.module.scss';

export interface SwitchProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'size'> {
  size?: 'sm' | 'md';
}

/**
 * An on/off setting that applies immediately. For a choice that is submitted
 * with a form, use `Checkbox`.
 */
export function Switch({ size = 'md', className, style, children, ...rest }: SwitchProps) {
  return (
    <label className={cx(styles.root, className)} style={style}>
      <span className={cx(styles.control, styles[size])}>
        <input type="checkbox" role="switch" className={styles.input} {...rest} />
        <span className={styles.track} />
      </span>
      {children != null && <span>{children}</span>}
    </label>
  );
}
