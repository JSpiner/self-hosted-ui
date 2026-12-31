import { type ComponentPropsWithRef, createContext, type HTMLAttributes, use, useId, useMemo } from 'react';
import { cx } from '../../utils/cx';
import { useControllableState } from '../../utils/useControllableState';
import styles from './Radio.module.scss';

interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  disabled: boolean;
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
}

/** Groups radios into one choice. Label it with `aria-label` or `aria-labelledby`. */
export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  name,
  disabled = false,
  orientation = 'vertical',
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
    () => ({ name: groupName, value: current, disabled, select }),
    [groupName, current, disabled, select],
  );

  return (
    <RadioGroupContext value={context}>
      <div
        role="radiogroup"
        aria-orientation={orientation}
        aria-disabled={disabled || undefined}
        className={cx(styles.group, orientation === 'horizontal' && styles.horizontal, className)}
        {...rest}
      />
    </RadioGroupContext>
  );
}

export interface RadioProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'size' | 'value'> {
  value: string;
}

/** One option. Inside a `RadioGroup` its checked state and name come from the group. */
export function Radio({ value, className, style, children, onChange, ...rest }: RadioProps) {
  const group = use(RadioGroupContext);
  const groupProps = group
    ? {
        name: group.name,
        checked: group.value === value,
        disabled: group.disabled || rest.disabled,
      }
    : null;

  return (
    <label className={cx(styles.root, className)} style={style}>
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
      {children != null && <span>{children}</span>}
    </label>
  );
}
