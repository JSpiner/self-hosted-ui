import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import type { ReactElement, ReactNode } from 'react';
import styles from './Tooltip.module.scss';

export interface TooltipProps {
  /** Short plain text. A tooltip is not reachable on touch, so never put essential content here. */
  content: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  /** Milliseconds of hover before it opens. */
  delay?: number;
  /** The element the tooltip describes. It must accept a ref and DOM props. */
  children: ReactElement<Record<string, unknown>>;
}

/** A hint shown on hover and keyboard focus. */
export function Tooltip({ content, side = 'top', delay = 400, children }: TooltipProps) {
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={children} delay={delay} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={side} sideOffset={8} className={styles.positioner}>
          <BaseTooltip.Popup className={styles.popup}>{content}</BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}

/** Optional: wrap a toolbar so its tooltips share one delay and switch instantly between neighbours. */
export const TooltipProvider = BaseTooltip.Provider;
