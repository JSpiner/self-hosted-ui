import { Progress } from '@base-ui/react/progress';
import { cx } from '../../utils/cx';
import styles from './ProgressBar.module.scss';

export interface ProgressBarProps {
  /** Progress from `min` to `max`. `null` means in progress with no known end. */
  value: number | null;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  /** `brand` for the project's own measure; a status colour only when the bar itself reports that status. */
  color?: 'primary' | 'brand' | 'positive' | 'cautionary' | 'negative';
  /** Required: says what is progressing. */
  'aria-label': string;
  className?: string;
}

export function ProgressBar({
  value,
  min = 0,
  max = 100,
  size = 'md',
  color = 'primary',
  'aria-label': ariaLabel,
  className,
}: ProgressBarProps) {
  return (
    <Progress.Root value={value} min={min} max={max} aria-label={ariaLabel} className={className}>
      <Progress.Track className={cx(styles.track, styles[size])}>
        <Progress.Indicator className={cx(styles.indicator, color !== 'primary' && styles[color])} />
      </Progress.Track>
    </Progress.Root>
  );
}
