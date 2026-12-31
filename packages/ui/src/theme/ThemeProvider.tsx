import type { ComponentPropsWithoutRef } from 'react';
import styles from './ThemeProvider.module.scss';

export type Theme = 'light' | 'dark' | 'system';

export interface ThemeProviderProps extends ComponentPropsWithoutRef<'div'> {
  /** `system` follows the OS setting, or the nearest pinned ancestor. */
  theme?: Theme;
}

/** Themes a subtree. To theme the whole page, including `body`, use {@link applyTheme}. */
export function ThemeProvider({ theme = 'system', className, ...rest }: ThemeProviderProps) {
  return (
    <div
      data-theme={theme === 'system' ? undefined : theme}
      className={[styles.root, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
}

/** Pins the theme on an element (the document root by default). `system` removes the pin. */
export function applyTheme(theme: Theme, element: HTMLElement = document.documentElement) {
  if (theme === 'system') element.removeAttribute('data-theme');
  else element.setAttribute('data-theme', theme);
}
