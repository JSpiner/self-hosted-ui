import { Slider as BaseSlider } from '@base-ui/react/slider';
import { cx } from '../../utils/cx';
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
  /** Required: names the slider for assistive technology. */
  'aria-label': string;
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
  className,
}: SliderProps) {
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
          <BaseSlider.Thumb className={styles.thumb} aria-label={ariaLabel} />
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
