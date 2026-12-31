import { type CSSProperties, type HTMLAttributes, useMemo } from 'react';
import { cx } from '../../utils/cx';
import styles from './AnimatedNumber.module.scss';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export interface AnimatedNumberProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  value: number;
  /** Passed to `Intl.NumberFormat`, e.g. `{ style: 'currency', currency: 'KRW' }`. */
  format?: Intl.NumberFormatOptions;
  locale?: string;
}

/**
 * Shows a number whose digits roll to their new value when it changes.
 * Screen readers get the plain formatted number, not the rolling digits.
 */
export function AnimatedNumber({ value, format, locale = 'ko-KR', className, ...rest }: AnimatedNumberProps) {
  const text = useMemo(() => new Intl.NumberFormat(locale, format).format(value), [value, format, locale]);
  const chars = [...text];

  return (
    <span className={cx(styles.number, className)} {...rest}>
      <span className={styles.label}>{text}</span>
      <span aria-hidden="true" style={{ display: 'inline-flex' }}>
        {chars.map((char, index) => {
          // Keyed from the right so the ones digit stays the same element when a digit is added.
          const key = chars.length - index;
          if (!DIGITS.includes(char)) return <span key={`s${key}`}>{char}</span>;
          return (
            <span key={`d${key}`} className={styles.digit}>
              <span className={styles.column} style={{ '--_digit': Number(char) } as CSSProperties}>
                {DIGITS.map((digit) => (
                  <span key={digit} className={styles.cell}>
                    {digit}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
