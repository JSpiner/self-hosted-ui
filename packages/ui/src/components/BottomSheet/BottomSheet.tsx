import { Drawer } from '@base-ui/react/drawer';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './BottomSheet.module.scss';

export interface BottomSheetContentProps {
  /** Names the sheet for assistive technology. Always required. */
  title: ReactNode;
  description?: ReactNode;
  /** Actions pinned under the body, each taking equal width. */
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
}

function BottomSheetContent({ title, description, footer, className, children }: BottomSheetContentProps) {
  return (
    <Drawer.Portal>
      <Drawer.Backdrop className={styles.backdrop} />
      <Drawer.Viewport className={styles.viewport}>
        <Drawer.Popup className={cx(styles.popup, className)}>
          <div className={styles.handle} aria-hidden="true" />
          <Drawer.Content className={styles.content}>
            <div className={styles.header}>
              <Drawer.Title className={styles.title}>{title}</Drawer.Title>
              {description != null && (
                <Drawer.Description className={styles.description}>{description}</Drawer.Description>
              )}
            </div>
            <div className={styles.body}>{children}</div>
            {footer != null && <div className={styles.footer}>{footer}</div>}
          </Drawer.Content>
        </Drawer.Popup>
      </Drawer.Viewport>
    </Drawer.Portal>
  );
}

/**
 * A sheet that rises from the bottom edge, for a short choice or a few inputs on mobile.
 * It closes by dragging down, the backdrop, or Escape.
 *
 * `Root` holds the open state. `Trigger` and `Close` take `render={<Button />}`.
 */
export const BottomSheet = {
  Root: Drawer.Root,
  Trigger: Drawer.Trigger,
  Close: Drawer.Close,
  Content: BottomSheetContent,
};
