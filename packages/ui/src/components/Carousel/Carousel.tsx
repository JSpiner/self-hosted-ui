import { Children, type CSSProperties, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '../../icons';
import { cx } from '../../utils/cx';
import { IconButton } from '../IconButton';
import styles from './Carousel.module.scss';

export interface CarouselProps {
  /** Required: names the carousel, e.g. "추천 상품". */
  'aria-label': string;
  /** Each child is one slide. */
  children: ReactNode;
  /** Width of a slide as a CSS length. `100%` shows one at a time; smaller values let the next one peek. */
  slideWidth?: string;
  /** Space between slides as a CSS length. */
  gap?: string;
  showControls?: boolean;
  showIndicator?: boolean;
  onIndexChange?: (index: number) => void;
  className?: string;
}

/**
 * A row of slides the user swipes or scrolls through. It uses native scrolling with
 * snap points, so touch, trackpad and keyboard all work. It does not auto-advance.
 */
export function Carousel({
  'aria-label': ariaLabel,
  children,
  slideWidth = '100%',
  gap = 'var(--shu-space-12)',
  showControls = true,
  showIndicator = true,
  onIndexChange,
  className,
}: CarouselProps) {
  const slides = Children.toArray(children);
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const onIndexChangeRef = useRef(onIndexChange);
  onIndexChangeRef.current = onIndexChange;

  // The current slide is the one whose start edge is nearest the track's start edge.
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    let nearest = 0;
    let best = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, i) => {
      const distance = Math.abs((child as HTMLElement).offsetLeft - track.offsetLeft - track.scrollLeft);
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });
    setIndex((previous) => {
      if (previous !== nearest) onIndexChangeRef.current?.(nearest);
      return nearest;
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener('scroll', measure, { passive: true });
    return () => track.removeEventListener('scroll', measure);
  }, [measure]);

  const scrollTo = (target: number) => {
    const track = trackRef.current;
    const slide = track?.children[target] as HTMLElement | undefined;
    if (track && slide) track.scrollTo({ left: slide.offsetLeft - track.offsetLeft });
  };

  const last = slides.length - 1;
  return (
    <section
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      className={cx(styles.root, className)}
      style={{ '--_slide-width': slideWidth, '--_gap': gap } as CSSProperties}
    >
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be keyboard focusable */}
      <ul ref={trackRef} className={styles.track} tabIndex={0}>
        {slides.map((slide, i) => (
          <li
            // biome-ignore lint/suspicious/noArrayIndexKey: slides are positional
            key={i}
            className={styles.slide}
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}`}
          >
            {slide}
          </li>
        ))}
      </ul>
      {showControls && slides.length > 1 && (
        <div className={styles.controls}>
          <IconButton
            aria-label="이전"
            className={cx(index === 0 && styles.hidden)}
            onClick={() => scrollTo(index - 1)}
          >
            <ChevronLeftIcon />
          </IconButton>
          <IconButton
            aria-label="다음"
            className={cx(index >= last && styles.hidden)}
            onClick={() => scrollTo(index + 1)}
          >
            <ChevronRightIcon />
          </IconButton>
        </div>
      )}
      {showIndicator && slides.length > 1 && (
        <div className={styles.dots} aria-hidden="true">
          {slides.map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: dots are positional
            <span key={i} className={styles.dot} data-active={i === index ? '' : undefined} />
          ))}
        </div>
      )}
      <span className={styles.status} aria-live="polite">
        {`${index + 1} / ${slides.length}`}
      </span>
    </section>
  );
}
