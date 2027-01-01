import type { ComponentPropsWithRef } from 'react';
import { cx } from '../../utils/cx';
import styles from './IconButton.module.scss';

export interface IconButtonProps extends ComponentPropsWithRef<'button'> {
  /** Required: an icon alone has no accessible name. */
  'aria-label': string;
  variant?: 'clear' | 'fill' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

/** A button that shows only an icon. Pass the icon as children. */
export function IconButton({ variant = 'clear', size = 'md', className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      className={cx(styles.button, variant !== 'clear' && styles[variant], styles[size], className)}
      {...rest}
    />
  );
}
