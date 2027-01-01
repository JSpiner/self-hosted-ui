import { BottomCTA, Button, Text } from '@jspiner/self-hosted-ui';
import { createContext, type ReactNode, use, useSyncExternalStore } from 'react';
import type { Draft, FieldName } from './form';

/** What every step gets: the draft, a way to change it, and the message to show for a field. */
export interface StepProps {
  draft: Draft;
  set: (patch: Partial<Draft>) => void;
  /** The field's message, once the field was left or 다음 was pressed. Undefined until then. */
  error: (field: FieldName) => string | undefined;
  /** Call when the user leaves a field, so its message may show from now on. */
  touch: (field: FieldName) => void;
}

/** The id of a field's control (or of its group), so the first invalid one can be found and focused. */
export const fieldId = (field: FieldName) => `apply-${field}`;

/* Below md (768px) the form is used by touch: controls are 44px and the main action is pinned to the bottom. */

const mobileQuery = '(max-width: 767px)';

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

export const useIsMobile = () => useSyncExternalStore(subscribe, () => window.matchMedia(mobileQuery).matches);

const MobileContext = createContext(false);
export const MobileProvider = MobileContext.Provider;

/** `size` for `TextInput`, `Select` and `Button`. */
export const useControlSize = () => (use(MobileContext) ? 'lg' : 'md');

/** The top of a step: its name, and one line when the step needs explaining. Focus moves here when the step changes. */
export function StepHead({ title, description }: { title: string; description?: ReactNode }) {
  return (
    <header className="apply-head">
      <Text as="h1" level="t3" weight="semibold" color="strong" id="apply-title" tabIndex={-1}>
        {title}
      </Text>
      {description && (
        <Text as="p" level="t6" color="alternative">
          {description}
        </Text>
      )}
    </header>
  );
}

/**
 * A label, help text and error for controls `Field` does not connect to: radios, checkboxes, a slider, a switch.
 * Name the control inside with `aria-labelledby={`${id}-label`}` and describe it with `${id}-message`.
 */
export function Group({
  id,
  label,
  required = false,
  aside,
  description,
  error,
  children,
}: {
  id: string;
  label: ReactNode;
  required?: boolean;
  /** Shown at the end of the label's line, such as the slider's current value. */
  aside?: ReactNode;
  description?: ReactNode;
  error?: string;
  children: ReactNode;
}) {
  const message = error ?? description;
  return (
    <div className="apply-group" id={id}>
      <div className="apply-group-label">
        <span id={`${id}-label`}>
          {label}
          {required && (
            <span className="apply-required" aria-hidden="true">
              *
            </span>
          )}
        </span>
        {aside}
      </div>
      {children}
      {message && (
        <p
          id={`${id}-message`}
          className="apply-message"
          data-error={error ? '' : undefined}
          role={error ? 'alert' : undefined}
        >
          {message}
        </p>
      )}
    </div>
  );
}

/** Several fields that answer one question, under one small name. */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="apply-section">
      <Text as="h2" level="t6" weight="semibold" color="strong">
        {title}
      </Text>
      {children}
    </section>
  );
}

/**
 * The step's buttons. On desktop they end the form; on touch screens they are pinned to the bottom.
 * `note` sits next to the main button: the amount the decision depends on, or why it failed.
 */
export function Actions({
  back,
  submitLabel,
  loading = false,
  note,
}: {
  back?: () => void;
  submitLabel: string;
  loading?: boolean;
  note?: ReactNode;
}) {
  const mobile = use(MobileContext);

  if (mobile) {
    return (
      // The note rides in the pinned bar, so it is next to the button wherever the page is scrolled.
      <BottomCTA className="apply-cta">
        {note && <div className="apply-cta-note">{note}</div>}
        {back && (
          <Button variant="outline" size="xl" className="apply-cta-back" onClick={back}>
            이전
          </Button>
        )}
        <Button type="submit" size="xl" loading={loading}>
          {submitLabel}
        </Button>
      </BottomCTA>
    );
  }

  return (
    <div className="apply-actions">
      {back && (
        <Button variant="outline" onClick={back}>
          이전
        </Button>
      )}
      <div className="apply-actions-main">
        {note}
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </div>
  );
}

/** Label and value pairs, for reading back what was entered. */
export function Facts({ items }: { items: [label: string, value: ReactNode][] }) {
  return (
    <dl className="apply-facts">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
