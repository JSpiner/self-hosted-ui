import { createContext, type HTMLAttributes, type ReactNode, use, useId, useMemo } from 'react';
import { cx } from '../../utils/cx';
import styles from './Field.module.scss';

interface FieldContextValue {
  id: string;
  describedBy: string | undefined;
  invalid: boolean;
  disabled: boolean;
  required: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

export interface FieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  label: ReactNode;
  /** Help text shown under the control. */
  description?: ReactNode;
  /** Error text. When set, the control is marked invalid and this replaces the description. */
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  /** The control: `TextInput`, `TextArea`, or anything that calls `useFieldControl`. */
  children: ReactNode;
}

/** Gives a control its label, help text and error, and links them for assistive technology. */
export function Field({
  label,
  description,
  error,
  required = false,
  disabled = false,
  id,
  className,
  children,
  ...rest
}: FieldProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const messageId = `${controlId}-message`;
  const invalid = error != null && error !== false && error !== '';
  const message = invalid ? error : description;
  const hasMessage = message != null && message !== false && message !== '';

  const context = useMemo(
    () => ({ id: controlId, describedBy: hasMessage ? messageId : undefined, invalid, disabled, required }),
    [controlId, hasMessage, messageId, invalid, disabled, required],
  );

  return (
    <FieldContext value={context}>
      <div className={cx(styles.field, className)} {...rest}>
        <label htmlFor={controlId} className={styles.label}>
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </label>
        {children}
        {hasMessage && (
          <p
            id={messageId}
            className={cx(styles.message, invalid && styles.error)}
            role={invalid ? 'alert' : undefined}
          >
            {message}
          </p>
        )}
      </div>
    </FieldContext>
  );
}

interface FieldGroupContextValue {
  labelId: string;
  describedBy: string | undefined;
  invalid: boolean;
}

const FieldGroupContext = createContext<FieldGroupContextValue | null>(null);

export interface FieldGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  label: ReactNode;
  /** Help text shown under the controls. */
  description?: ReactNode;
  /** Error text. When set, it replaces the description. */
  error?: ReactNode;
  required?: boolean;
  /** `RadioGroup`, several `Checkbox`es, a `Switch`, a `Slider` or a `SegmentedControl`. */
  children: ReactNode;
}

/**
 * `Field` for controls that are not one text box: a set of radios or checkboxes, a switch, a slider.
 * It names the set for assistive technology and shows the help or error text under it.
 */
export function FieldGroup({
  label,
  description,
  error,
  required = false,
  id,
  className,
  children,
  ...rest
}: FieldGroupProps) {
  const generatedId = useId();
  const groupId = id ?? generatedId;
  const labelId = `${groupId}-label`;
  const messageId = `${groupId}-message`;
  const invalid = error != null && error !== false && error !== '';
  const message = invalid ? error : description;
  const hasMessage = message != null && message !== false && message !== '';

  const context = useMemo(
    () => ({ labelId, describedBy: hasMessage ? messageId : undefined, invalid }),
    [labelId, hasMessage, messageId, invalid],
  );

  return (
    <FieldGroupContext value={context}>
      <div
        role="group"
        id={groupId}
        aria-labelledby={labelId}
        aria-describedby={hasMessage ? messageId : undefined}
        className={cx(styles.field, className)}
        {...rest}
      >
        <span id={labelId} className={styles.label}>
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </span>
        {children}
        {hasMessage && (
          <p
            id={messageId}
            className={cx(styles.message, invalid && styles.error)}
            role={invalid ? 'alert' : undefined}
          >
            {message}
          </p>
        )}
      </div>
    </FieldGroupContext>
  );
}

/** For a control with no label of its own, such as a slider thumb: the ids of the surrounding `FieldGroup`. */
export function useFieldGroup() {
  return use(FieldGroupContext);
}

interface ControlProps {
  id?: string;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
  'aria-describedby'?: string;
}

/**
 * Resolves a control's attributes from the surrounding `Field`. Props set on the
 * control itself win. Works without a `Field` too.
 */
export function useFieldControl(props: ControlProps) {
  const field = use(FieldContext);
  const invalid = props.invalid ?? field?.invalid ?? false;
  return {
    id: props.id ?? field?.id,
    disabled: props.disabled ?? field?.disabled,
    required: props.required ?? field?.required,
    invalid,
    'aria-invalid': invalid || undefined,
    'aria-describedby': [props['aria-describedby'], field?.describedBy].filter(Boolean).join(' ') || undefined,
  };
}
