import { Toast as BaseToast } from '@base-ui/react/toast';
import { type ReactNode, useMemo } from 'react';
import { CheckIcon, CloseIcon } from '../../icons';
import styles from './Toast.module.scss';

export type ToastType = 'default' | 'success' | 'error';

export interface ToastOptions {
  title: ReactNode;
  description?: ReactNode;
  type?: ToastType;
  /** Milliseconds before it closes by itself. Defaults to the provider's `duration`. */
  duration?: number;
  /** One short action, such as undo. Pressing it closes the toast. */
  action?: { label: string; onClick: () => void };
}

function ToastList() {
  const { toasts, close } = BaseToast.useToastManager();
  return toasts.map((toast) => (
    <BaseToast.Root key={toast.id} toast={toast} className={styles.toast} swipeDirection="down">
      {(toast.type === 'success' || toast.type === 'error') && (
        <span className={styles.icon} aria-hidden="true">
          {toast.type === 'success' ? <CheckIcon /> : <CloseIcon />}
        </span>
      )}
      <BaseToast.Content className={styles.text}>
        <BaseToast.Title className={styles.title}>{toast.title}</BaseToast.Title>
        {toast.description != null && (
          <BaseToast.Description className={styles.description}>{toast.description}</BaseToast.Description>
        )}
      </BaseToast.Content>
      {toast.actionProps && (
        <BaseToast.Action className={styles.action} onClick={() => close(toast.id)}>
          {toast.actionProps.children}
        </BaseToast.Action>
      )}
    </BaseToast.Root>
  ));
}

export interface ToastProviderProps {
  /** Default time on screen, in milliseconds. */
  duration?: number;
  /** How many toasts can show at once. Older ones wait. */
  limit?: number;
  children?: ReactNode;
}

/** Put this once near the root of the app. `useToast` works anywhere below it. */
export function ToastProvider({ duration = 3000, limit = 3, children }: ToastProviderProps) {
  return (
    <BaseToast.Provider timeout={duration} limit={limit}>
      {children}
      <BaseToast.Portal>
        <BaseToast.Viewport className={styles.viewport}>
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

/**
 * Shows brief, non-blocking feedback after an action.
 *
 * @example
 * const toast = useToast();
 * toast.show('저장했어요');
 * toast.show({ title: '저장하지 못했어요', description: '잠시 후 다시 시도해 주세요', type: 'error' });
 */
export function useToast() {
  const manager = BaseToast.useToastManager();
  return useMemo(
    () => ({
      /** Returns the toast id, which `close` accepts. */
      show(input: ReactNode | ToastOptions): string {
        const options: ToastOptions =
          typeof input === 'object' && input !== null && 'title' in input ? input : { title: input as ReactNode };
        return manager.add({
          title: options.title,
          description: options.description,
          type: options.type ?? 'default',
          timeout: options.duration,
          actionProps: options.action && { children: options.action.label, onClick: options.action.onClick },
        });
      },
      close: (id?: string) => manager.close(id),
    }),
    [manager],
  );
}
