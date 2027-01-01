import { type ComponentPropsWithRef, createContext, type HTMLAttributes, use, useId, useMemo } from 'react';
import { cx } from '../../utils/cx';
import { useControllableState } from '../../utils/useControllableState';
import styles from './Radio.module.scss';

interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  disabled: boolean;
  size: 'md' | 'lg';
  select: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Shared `name` for form submission. Generated when omitted. */
  name?: string;
  disabled?: boolean;
  orientation?: 'vertical' | 'horizontal';
  /** `lg` is the touch size: larger circles in rows at least 44px tall. */
  size?: 'md' | 'lg';
}

/** Groups radios into one choice. Label it with `aria-label` or `aria-labelledby`. */
export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  name,
  disabled = false,
  orientation = 'vertical',
  size = 'md',
  className,
  ...rest
}: RadioGroupProps) {
  const generatedName = useId();
  const [current, select] = useControllableState<string | undefined>(
    value,
    defaultValue,
    onValueChange as ((next: string | undefined) => void) | undefined,
  );
  const groupName = name ?? generatedName;
  const context = useMemo(
    () => ({ name: groupName, value: current, disabled, size, select }),
    [groupName, current, disabled, size, select],
  );

  return (
    <RadioGroupContext value={context}>
      <div
        role="radiogroup"
        aria-orientation={orientation}
        aria-disabled={disabled || undefined}
        className={cx(
          styles.group,
          orientation === 'horizontal' && styles.horizontal,
          size === 'lg' && styles.touchGroup,
          className,
        )}
        {...rest}
      />
    </RadioGroupContext>
  );
}

export interface RadioProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'size' | 'value'> {
  value: string;
  /** Inside a `RadioGroup` the group's size applies. */
  size?: 'md' | 'lg';
}

/** One option. Inside a `RadioGroup` its checked state and name come from the group. */
export function Radio({ value, size, className, style, children, onChange, ...rest }: RadioProps) {
  const group = use(RadioGroupContext);
  const touch = (group?.size ?? size ?? 'md') === 'lg';
  const groupProps = group
    ? {
        name: group.name,
        checked: group.value === value,
        disabled: group.disabled || rest.disabled,
      }
    : null;

  return (
    <label className={cx(styles.root, touch && styles.touch, className)} style={style}>
      <span className={styles.control}>
        <input
          {...rest}
          {...groupProps}
          type="radio"
          value={value}
          className={styles.input}
          onChange={(event) => {
            onChange?.(event);
            if (event.target.checked) group?.select(value);
          }}
        />
        <span className={styles.circle} />
      </span>
      {children != null && <span className={styles.label}>{children}</span>}
    </label>
  );
}
