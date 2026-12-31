import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './SectionHeader.module.scss';

export interface SectionHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  /** A small action on the right, usually a `TextButton` such as "전체 보기". */
  action?: ReactNode;
  /** Heading level for the document outline. The look does not change. */
  as?: 'h2' | 'h3' | 'h4';
  className?: string;
}

/** The title of a section of a screen, above a list or a group of cards. */
export function SectionHeader({ title, description, action, as: Heading = 'h2', className }: SectionHeaderProps) {
  return (
    <div className={cx(styles.header, className)}>
      <div className={styles.text}>
        <Heading className={styles.title}>{title}</Heading>
        {description != null && <p className={styles.description}>{description}</p>}
      </div>
      {action != null && <div className={styles.action}>{action}</div>}
    </div>
  );
}
