import { Dialog } from '@base-ui/react/dialog';
import type { HTMLAttributes, ReactNode } from 'react';
import { CloseIcon } from '../../icons';
import { cx } from '../../utils/cx';
import { IconButton } from '../IconButton';
import styles from './Modal.module.scss';

export interface ModalContentProps {
  /** Names the dialog for assistive technology. Always required. */
  title: ReactNode;
  description?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** Actions, right-aligned under the body. Usually `Modal.Close` rendered as buttons. */
  footer?: ReactNode;
  /** Hide the corner close button. Escape and outside click still close the modal. */
  hideClose?: boolean;
  closeLabel?: string;
  className?: string;
  children?: ReactNode;
}

function ModalContent({
  title,
  description,
  size = 'md',
  footer,
  hideClose = false,
  closeLabel = '닫기',
  className,
  children,
}: ModalContentProps) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className={styles.backdrop} />
      <Dialog.Popup className={cx(styles.popup, styles[size], className)}>
        <div className={styles.header}>
          <div className={styles.heading}>
            <Dialog.Title className={styles.title}>{title}</Dialog.Title>
            {description != null && (
              <Dialog.Description className={styles.description}>{description}</Dialog.Description>
            )}
          </div>
          {!hideClose && (
            <Dialog.Close
              render={
                <IconButton aria-label={closeLabel} size="sm" className={styles.close}>
                  <CloseIcon />
                </IconButton>
              }
            />
          )}
        </div>
        <div className={styles.body}>{children}</div>
        {footer != null && <ModalFooter>{footer}</ModalFooter>}
      </Dialog.Popup>
    </Dialog.Portal>
  );
}

function ModalFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx(styles.footer, className)} {...rest} />;
}

/**
 * A centred dialog for a task that needs the user's full attention.
 *
 * `Root` holds the open state (`open` / `onOpenChange`, or `defaultOpen`).
 * `Trigger` and `Close` render a `<button>`; pass `render={<Button />}` to use a styled one.
 */
export const Modal = {
  Root: Dialog.Root,
  Trigger: Dialog.Trigger,
  Close: Dialog.Close,
  Content: ModalContent,
};
