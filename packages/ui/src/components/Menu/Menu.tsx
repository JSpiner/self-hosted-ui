import { Menu as BaseMenu } from '@base-ui/react/menu';
import type { ComponentProps, ReactNode } from 'react';
import { CheckIcon } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './Menu.module.scss';

export interface MenuContentProps {
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  className?: string;
  children?: ReactNode;
}

function MenuContent({ side = 'bottom', align = 'start', className, children }: MenuContentProps) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner side={side} align={align} sideOffset={6} className={styles.positioner}>
        <BaseMenu.Popup className={cx(styles.popup, className)}>{children}</BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export interface MenuItemProps extends Omit<ComponentProps<typeof BaseMenu.Item>, 'className'> {
  /** `danger` marks a destructive action such as delete. */
  tone?: 'default' | 'danger';
  className?: string;
}

function MenuItem({ tone = 'default', className, ...rest }: MenuItemProps) {
  return <BaseMenu.Item className={cx(styles.item, tone === 'danger' && styles.danger, className)} {...rest} />;
}

export interface MenuRadioItemProps extends Omit<ComponentProps<typeof BaseMenu.RadioItem>, 'className'> {
  className?: string;
}

// Choosing closes the menu, like any other item. Pass `closeOnClick={false}` to keep it open.
function MenuRadioItem({ className, children, closeOnClick = true, ...rest }: MenuRadioItemProps) {
  return (
    <BaseMenu.RadioItem closeOnClick={closeOnClick} className={cx(styles.item, styles.radioItem, className)} {...rest}>
      <span className={styles.radioLabel}>{children as ReactNode}</span>
      <BaseMenu.RadioItemIndicator className={styles.indicator}>
        <CheckIcon />
      </BaseMenu.RadioItemIndicator>
    </BaseMenu.RadioItem>
  );
}

function MenuGroupLabel({
  className,
  ...rest
}: Omit<ComponentProps<typeof BaseMenu.GroupLabel>, 'className'> & { className?: string }) {
  return <BaseMenu.GroupLabel className={cx(styles.groupLabel, className)} {...rest} />;
}

function MenuSeparator() {
  return <div role="separator" className={styles.separator} />;
}

/**
 * A list of actions opened from a button. Arrow keys move, Enter activates, typing jumps to an item.
 * For choosing a value in a form, use `Select`.
 */
export const Menu = {
  Root: BaseMenu.Root,
  Trigger: BaseMenu.Trigger,
  Content: MenuContent,
  Item: MenuItem,
  /** One choice among several, such as an assignee or a sort order. Wrap `RadioItem`s and give it `value`. */
  RadioGroup: BaseMenu.RadioGroup,
  /** Shows a check when its `value` is the group's value. */
  RadioItem: MenuRadioItem,
  Group: BaseMenu.Group,
  GroupLabel: MenuGroupLabel,
  Separator: MenuSeparator,
};
