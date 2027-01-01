import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import type { ComponentProps } from 'react';
import { cx } from '../../utils/cx';
import styles from './Tabs.module.scss';

type WithClassName<T> = Omit<T, 'className'> & { className?: string };

export interface TabsListProps extends WithClassName<ComponentProps<typeof BaseTabs.List>> {
  /** Tabs share the full width equally, instead of sizing to their labels. */
  fullWidth?: boolean;
  /** `line` is an underlined row across a page; `pill` is a row of chips above a list it filters. */
  variant?: 'line' | 'pill';
}

function TabsList({ fullWidth = false, variant = 'line', className, children, ...rest }: TabsListProps) {
  return (
    <BaseTabs.List className={cx(styles.list, styles[variant], fullWidth && styles.fullWidth, className)} {...rest}>
      {children}
      {variant === 'line' && <BaseTabs.Indicator className={styles.indicator} />}
    </BaseTabs.List>
  );
}

function Tab({ className, ...rest }: WithClassName<ComponentProps<typeof BaseTabs.Tab>>) {
  return <BaseTabs.Tab className={cx(styles.tab, className)} {...rest} />;
}

function TabPanel({ className, ...rest }: WithClassName<ComponentProps<typeof BaseTabs.Panel>>) {
  return <BaseTabs.Panel className={cx(styles.panel, className)} {...rest} />;
}

/**
 * Switches between views of the same context. Each `Tab` and its `Panel` share a `value`.
 * `Root` takes `value` / `onValueChange`, or `defaultValue`.
 */
export const Tabs = {
  Root: BaseTabs.Root,
  List: TabsList,
  Tab,
  Panel: TabPanel,
};
