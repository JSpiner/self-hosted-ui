import { Slider as BaseSlider } from '@base-ui/react/slider';
import { cx } from '../../utils/cx';
import { useFieldGroup } from '../Field/Field';
import styles from './Slider.module.scss';

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  /** Fires continuously while dragging. */
  onValueChange?: (value: number) => void;
  /** Fires once when the drag ends or a key is released. */
  onValueCommitted?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  name?: string;
  /** Names the slider for assistive technology. Not needed inside a `FieldGroup`, whose label is used. */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  id?: string;
  className?: string;
}

/** Picks a number from a range by dragging. Arrow keys step; Home and End jump to the ends. */
export function Slider({
  value,
  defaultValue,
  onValueChange,
  onValueCommitted,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  name,
  'aria-label': ariaLabel,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  id,
  className,
}: SliderProps) {
  const group = useFieldGroup();
  return (
    <BaseSlider.Root
      value={value}
      defaultValue={value === undefined ? (defaultValue ?? min) : undefined}
      onValueChange={(next) => onValueChange?.(next as number)}
      onValueCommitted={(next) => onValueCommitted?.(next as number)}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      name={name}
      className={cx(styles.root, className)}
    >
      <BaseSlider.Control className={styles.control}>
        <BaseSlider.Track className={styles.track}>
          <BaseSlider.Indicator className={styles.indicator} />
          <BaseSlider.Thumb
            id={id}
            className={styles.thumb}
            aria-label={ariaLabel}
            aria-labelledby={labelledBy ?? (ariaLabel ? undefined : group?.labelId)}
            aria-describedby={[describedBy, group?.describedBy].filter(Boolean).join(' ') || undefined}
          />
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
