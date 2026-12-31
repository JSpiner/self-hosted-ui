import { type CSSProperties, type HTMLAttributes, useEffect, useRef, useState } from 'react';
import { cx } from '../../utils/cx';
import styles from './Reveal.module.scss';

export interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  /** Milliseconds to wait after entering the viewport. Use it to stagger siblings. */
  delay?: number;
  /** How far it rises while fading in, as a CSS length. */
  distance?: string;
  /** Hide again when it leaves the viewport, and replay on return. */
  repeat?: boolean;
}

/**
 * Fades and lifts its content into place the first time it scrolls into view.
 * Content is shown immediately when motion is reduced or the browser cannot observe it.
 */
export function Reveal({ delay = 0, distance, repeat = false, className, style, ...rest }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          setVisible(true);
          if (!repeat) observer.disconnect();
        } else if (repeat) {
          setVisible(false);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [repeat]);

  const vars = { '--_delay': `${delay}ms`, ...(distance ? { '--_distance': distance } : null) } as CSSProperties;
  return (
    <div
      ref={ref}
      className={cx(styles.reveal, className)}
      data-hidden={visible ? undefined : ''}
      style={{ ...vars, ...style }}
      {...rest}
    />
  );
}
