import { Select as BaseSelect } from '@base-ui/react/select';
import type { FocusEventHandler, ReactNode } from 'react';
import { CheckIcon, ChevronDownIcon } from '../../icons';
import { cx } from '../../utils/cx';
import { useFieldControl } from '../Field/Field';
import styles from './Select.module.scss';

export interface SelectItem<Value extends string = string> {
  value: Value;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps<Value extends string = string> {
  items: ReadonlyArray<SelectItem<Value>>;
  value?: Value | null;
  defaultValue?: Value;
  onValueChange?: (value: Value) => void;
  placeholder?: ReactNode;
  /** `sm` (28px) fits toolbars and table headers; `lg` (44px) is the touch size. */
  size?: 'sm' | 'md' | 'lg';
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  /** Submitted with a surrounding form. */
  name?: string;
  id?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
  /** Fires when focus leaves the trigger, for validating on blur. */
  onBlur?: FocusEventHandler<HTMLElement>;
  className?: string;
}

/** Picks one value from a list. Give it a label with `Field`, or `aria-label`. */
export function Select<Value extends string = string>({
  items,
  value,
  defaultValue,
  onValueChange,
  placeholder = '선택',
  size = 'md',
  invalid,
  name,
  onBlur,
  className,
  'aria-label': ariaLabel,
  ...rest
}: SelectProps<Value>) {
  const control = useFieldControl({ ...rest, invalid });
  return (
    <BaseSelect.Root
      items={items as ReadonlyArray<SelectItem>}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        if (next != null) onValueChange?.(next as Value);
      }}
      name={name}
      disabled={control.disabled}
      required={control.required}
    >
      <BaseSelect.Trigger
        id={control.id}
        aria-label={ariaLabel}
        aria-invalid={control['aria-invalid']}
        aria-describedby={control['aria-describedby']}
        data-invalid={control.invalid ? '' : undefined}
        onBlur={onBlur}
        className={cx(styles.trigger, styles[size], className)}
      >
        <BaseSelect.Value className={styles.value} placeholder={placeholder} />
        <BaseSelect.Icon className={styles.icon}>
          <ChevronDownIcon />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner alignItemWithTrigger={false} sideOffset={6} className={styles.positioner}>
          <BaseSelect.Popup className={styles.popup}>
            <BaseSelect.List>
              {items.map((item) => (
                <BaseSelect.Item key={item.value} value={item.value} disabled={item.disabled} className={styles.item}>
                  <BaseSelect.ItemText>{item.label}</BaseSelect.ItemText>
                  <BaseSelect.ItemIndicator className={styles.indicator}>
                    <CheckIcon />
                  </BaseSelect.ItemIndicator>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
