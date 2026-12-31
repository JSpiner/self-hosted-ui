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
