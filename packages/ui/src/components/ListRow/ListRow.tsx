import type { AriaAttributes, MouseEventHandler, ReactNode } from 'react';
import { ChevronRightIcon } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './ListRow.module.scss';

export interface ListRowProps extends AriaAttributes {
  title: ReactNode;
  description?: ReactNode;
  /** Before the text: an icon, avatar or thumbnail. */
  leading?: ReactNode;
  /** After the text: a value, badge or control such as a `Switch`. */
  trailing?: ReactNode;
  /** Makes the row a link. */
  href?: string;
  /** Makes the row a button. Do not combine with an interactive `trailing`. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Shows a chevron. On by default for rows with `href` or `onClick`. */
  chevron?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
}

/** One row of a list: settings, menus, search results. Stack rows directly, with a `Divider` if needed. */
export function ListRow({
  title,
  description,
  leading,
  trailing,
  href,
  onClick,
  chevron,
  disabled,
  className,
  // `id` and `aria-*`, for example `aria-expanded` on a row that opens something.
  ...rest
}: ListRowProps) {
  const interactive = href != null || onClick != null;
  const content = (
    <>
      {leading != null && <span className={styles.leading}>{leading}</span>}
      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        {description != null && <span className={styles.description}>{description}</span>}
      </span>
      {(trailing != null || (chevron ?? interactive)) && (
        <span className={styles.trailing}>
          {trailing}
          {(chevron ?? interactive) && (
            <span className={styles.chevron}>
              <ChevronRightIcon />
            </span>
          )}
        </span>
      )}
    </>
  );
  const classes = cx(styles.row, interactive && styles.interactive, className);

  if (href != null && !disabled) {
    return (
      <a {...rest} href={href} onClick={onClick} className={classes}>
        {content}
      </a>
    );
  }
  if (interactive) {
    return (
      <button {...rest} type="button" onClick={onClick} disabled={disabled} className={classes}>
        {content}
      </button>
    );
  }
  return (
    <div {...rest} className={classes}>
      {content}
    </div>
  );
}
