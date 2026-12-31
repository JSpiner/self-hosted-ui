import { Popover as BasePopover } from '@base-ui/react/popover';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Popover.module.scss';

export interface PopoverContentProps {
  title?: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  className?: string;
  children?: ReactNode;
}

function PopoverContent({ title, side = 'bottom', align = 'center', className, children }: PopoverContentProps) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner side={side} align={align} sideOffset={8} className={styles.positioner}>
        <BasePopover.Popup className={cx(styles.popup, className)}>
          {title != null && <BasePopover.Title className={styles.title}>{title}</BasePopover.Title>}
          {children}
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}

/**
 * A small surface anchored to its trigger, opened by click. Use it for extra detail
 * or a few controls; it can hold interactive content, unlike `Tooltip`.
 */
export const Popover = {
  Root: BasePopover.Root,
  Trigger: BasePopover.Trigger,
  Close: BasePopover.Close,
  Content: PopoverContent,
};
