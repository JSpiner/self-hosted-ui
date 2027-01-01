import { type HTMLAttributes, type ReactNode, useId } from 'react';
import { cx } from '../../utils/cx';
import { useControllableState } from '../../utils/useControllableState';
import styles from './SegmentedControl.module.scss';

export interface SegmentedControlItem<Value extends string = string> {
  value: Value;
  label: ReactNode;
  disabled?: boolean;
}

export interface SegmentedControlProps<Value extends string = string>
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  items: ReadonlyArray<SegmentedControlItem<Value>>;
  value?: Value;
  defaultValue?: Value;
  onValueChange?: (value: Value) => void;
  /** `lg` is the touch size, 44px tall. */
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  name?: string;
  disabled?: boolean;
}

/**
 * Picks one of two to five short options that change what is shown right away,
 * such as a period or a view mode. Label it with `aria-label`.
 */
export function SegmentedControl<Value extends string = string>({
  items,
  value,
  defaultValue,
  onValueChange,
  size = 'md',
  fullWidth = false,
  name,
  disabled = false,
  className,
  ...rest
}: SegmentedControlProps<Value>) {
  const generatedName = useId();
  const [current, select] = useControllableState<Value | undefined>(
    value,
    defaultValue ?? items[0]?.value,
    onValueChange as ((next: Value | undefined) => void) | undefined,
  );

  return (
    <div
      role="radiogroup"
      className={cx(styles.root, styles[size], fullWidth && styles.fullWidth, className)}
      {...rest}
    >
      {items.map((item) => (
        <label key={item.value} className={styles.segment}>
          <input
            type="radio"
            className={styles.input}
            name={name ?? generatedName}
            value={item.value}
            checked={current === item.value}
            disabled={disabled || item.disabled}
            onChange={() => select(item.value)}
          />
          {item.label}
        </label>
      ))}
    </div>
  );
}
