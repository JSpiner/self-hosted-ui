import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog';
import type { ReactNode } from 'react';
import { Button } from '../Button';
import styles from './Dialog.module.scss';

export interface AlertDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  confirmLabel?: string;
  /** Called when the confirm button is pressed. The dialog then closes. */
  onConfirm?: () => void;
}

export interface ConfirmDialogProps extends AlertDialogProps {
  cancelLabel?: string;
  onCancel?: () => void;
  /** `danger` colours the confirm button for destructive actions such as delete. */
  tone?: 'primary' | 'danger';
}

function DialogFrame({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = '확인',
  onConfirm,
  cancelLabel,
  onCancel,
  tone = 'primary',
}: ConfirmDialogProps & { cancelLabel?: string }) {
  return (
    <BaseAlertDialog.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <BaseAlertDialog.Portal>
        <BaseAlertDialog.Backdrop className={styles.backdrop} />
        <BaseAlertDialog.Popup className={styles.popup}>
          <BaseAlertDialog.Title className={styles.title}>{title}</BaseAlertDialog.Title>
          {description != null && (
            <BaseAlertDialog.Description className={styles.description}>{description}</BaseAlertDialog.Description>
          )}
          <div className={styles.actions}>
            {cancelLabel != null && (
              <BaseAlertDialog.Close render={<Button variant="weak" color="neutral" />} onClick={onCancel}>
                {cancelLabel}
              </BaseAlertDialog.Close>
            )}
            <BaseAlertDialog.Close render={<Button color={tone} />} onClick={onConfirm}>
              {confirmLabel}
            </BaseAlertDialog.Close>
          </div>
        </BaseAlertDialog.Popup>
      </BaseAlertDialog.Portal>
    </BaseAlertDialog.Root>
  );
}

/** Tells the user something they must acknowledge. One button. */
export function AlertDialog(props: AlertDialogProps) {
  return <DialogFrame {...props} />;
}

/**
 * Asks the user to confirm or cancel before something happens. It cannot be
 * dismissed by clicking outside, so the user always makes an explicit choice.
 */
export function ConfirmDialog({ cancelLabel = '취소', ...rest }: ConfirmDialogProps) {
  return <DialogFrame cancelLabel={cancelLabel} {...rest} />;
}
