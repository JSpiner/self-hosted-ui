import { Badge, type BadgeColor, Card, Text } from '@jspiner/self-hosted-ui';
import type { ReactNode } from 'react';
import { type Bean, type Order, type OrderStatus, statusLabel } from './data';

/** The top of every page: one title, at most one line under it, and the page's actions on the right. */
export function PageHead({
  title,
  description,
  action,
  back,
}: {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <header className="admin-head">
      {back && (
        <a className="admin-back" href={back.href}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="m15 5-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {back.label}
        </a>
      )}
      <div className="admin-head-row">
        <div className="admin-head-text">
          <Text as="h1" level="t3" weight="semibold" color="strong">
            {title}
          </Text>
          {description && (
            <Text as="p" level="st10" color="alternative">
              {description}
            </Text>
          )}
        </div>
        {action && <div className="admin-actions">{action}</div>}
      </div>
    </header>
  );
}

/**
 * One part of a page: a small name above a bordered box.
 * `flush` lets a table or a list of rows run to the box's edges.
 */
export function Panel({
  title,
  description,
  action,
  flush = false,
  children,
}: {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  flush?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="admin-panel">
      <div className="admin-panel-head">
        <Text as="h2" level="t6" weight="semibold" color="strong">
          {title}
        </Text>
        {description && (
          <Text as="p" level="st10" color="alternative">
            {description}
          </Text>
        )}
        {action}
      </div>
      <Card padding={flush ? 'none' : 'md'}>{children}</Card>
    </section>
  );
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="admin-empty">
      <Text as="p" level="t6" weight="medium" color="normal">
        {title}
      </Text>
      {children && (
        <Text as="p" level="st10" color="alternative">
          {children}
        </Text>
      )}
    </div>
  );
}

const statusColor: Record<OrderStatus, BadgeColor> = {
  paid: 'orange',
  preparing: 'blue',
  shipping: 'teal',
  done: 'grey',
  cancelled: 'grey',
};

/** The state is a dot and a word, so a full column of them stays quiet. */
export function StatusBadge({ status }: { status: Order['status'] }) {
  return (
    <Badge dot color={statusColor[status]}>
      {statusLabel[status]}
    </Badge>
  );
}

const roastOf = (bean: Bean) =>
  bean.note.includes('중강배전') ? 'dark' : bean.note.includes('중배전') ? 'medium' : 'light';

/** A bean's roast level as a small colour mark, the way the bags on the shelf are told apart. */
export function BeanChip({ bean }: { bean: Bean }) {
  return <span className="admin-bean" data-roast={roastOf(bean)} aria-hidden="true" />;
}

/** Two lines in one cell: what the row is, and the detail that tells it from its neighbours. */
export function Lines({ title, sub }: { title: ReactNode; sub: ReactNode }) {
  return (
    <span className="admin-lines">
      <span className="admin-lines-title">{title}</span>
      <span className="admin-lines-sub">{sub}</span>
    </span>
  );
}

export const DotsIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="5" cy="12" r="1.6" />
    <circle cx="12" cy="12" r="1.6" />
    <circle cx="19" cy="12" r="1.6" />
  </svg>
);

export const SearchIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    aria-hidden="true"
  >
    <path d="m20 20-4.2-4.2M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" strokeLinecap="round" />
  </svg>
);

export type SortDirection = 'ascending' | 'descending';

/** A column header that sorts the table. The arrow shows only on the column in use. */
export function SortHeader({
  label,
  direction,
  align,
  onSort,
}: {
  label: string;
  /** Set on the column the table is sorted by. */
  direction?: SortDirection;
  align?: 'end';
  onSort: () => void;
}) {
  return (
    <th aria-sort={direction ?? 'none'} data-align={align}>
      <button type="button" className="admin-sort" onClick={onSort}>
        {label}
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path
            d={direction === 'ascending' ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6'}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </th>
  );
}

/** Keeps which column a table is sorted by. Picking the same column again flips the direction. */
export const nextSort = <Key extends string>(
  current: { key: Key; direction: SortDirection },
  key: Key,
  first: SortDirection = 'descending',
): { key: Key; direction: SortDirection } =>
  current.key === key
    ? { key, direction: current.direction === 'ascending' ? 'descending' : 'ascending' }
    : { key, direction: first };

/** One number with its name above and a short note below. With `href` the whole cell is a link. */
export function Figure({ label, value, note, href }: { label: string; value: ReactNode; note: string; href?: string }) {
  const body = (
    <>
      <Text level="st10" color="alternative">
        {label}
      </Text>
      <span className="admin-figure-value">{value}</span>
      <Text level="t7" color="assistive">
        {note}
      </Text>
    </>
  );
  return href ? (
    <a className="admin-figure" href={href}>
      {body}
    </a>
  ) : (
    <div className="admin-figure">{body}</div>
  );
}
