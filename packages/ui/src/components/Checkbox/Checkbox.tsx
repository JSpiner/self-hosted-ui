import { type ComponentPropsWithRef, useEffect, useRef } from 'react';
import { cx } from '../../utils/cx';
import { mergeRefs } from '../../utils/mergeRefs';
import styles from './Checkbox.module.scss';

export interface CheckboxProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'size'> {
  /** Shows a dash: some, but not all, of the items this checkbox stands for are checked. */
  indeterminate?: boolean;
  /** `lg` is the touch size: a larger box in a row at least 44px tall. */
  size?: 'sm' | 'md' | 'lg';
}

/** A native checkbox with a label. Pass the label as children, or `aria-label` when there is none. */
export function Checkbox({
  indeterminate = false,
  size = 'md',
  className,
  style,
  children,
  ref,
  ...rest
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // `indeterminate` exists only as a DOM property, not an attribute.
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className={cx(styles.root, size === 'lg' && styles.touch, className)} style={style}>
      <span className={cx(styles.control, styles[size])}>
        <input ref={mergeRefs(inputRef, ref)} type="checkbox" className={styles.input} {...rest} />
        <span className={styles.box}>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d={indeterminate ? 'M3.5 8h9' : 'M3 8.5l3.2 3.2L13 4.8'}
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
      {children != null && <span className={styles.label}>{children}</span>}
    </label>
  );
}
