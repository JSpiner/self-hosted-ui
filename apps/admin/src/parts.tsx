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
          <Text as="h1" level="t2" weight="bold" color="strong">
            {title}
          </Text>
          {description && (
            <Text as="p" level="t6" color="alternative">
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
 * One sheet of paper on the canvas, with its name on top.
 * `flush` lets a table or a list of rows run to the sheet's edges.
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
    <Card as="section" padding="none" className="admin-panel">
      <div className="admin-panel-head">
        <div>
          <Text as="h2" level="t5" weight="semibold" color="strong">
            {title}
          </Text>
          {description && (
            <Text as="p" level="st10" color="alternative">
              {description}
            </Text>
          )}
        </div>
        {action}
      </div>
      <div className={flush ? 'admin-panel-flush' : 'admin-panel-body'}>{children}</div>
    </Card>
  );
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="admin-empty">
      <Text as="p" level="t6" weight="semibold" color="normal">
        {title}
      </Text>
      {children && (
        <Text as="p" level="t6" color="alternative">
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

/** The state sits in a dot on a neutral pill, so a full column of them stays quiet. */
export function StatusBadge({ status }: { status: Order['status'] }) {
  return (
    <Badge dot color={statusColor[status]}>
      {statusLabel[status]}
    </Badge>
  );
}

const roastOf = (bean: Bean) =>
  bean.note.includes('중강배전') ? 'dark' : bean.note.includes('중배전') ? 'medium' : 'light';

/** A bean's roast level as a colour, the way the bags on the shelf are told apart. */
export function BeanChip({ bean, size = 'md' }: { bean: Bean; size?: 'sm' | 'md' }) {
  return (
    <span className="admin-bean" data-roast={roastOf(bean)} data-size={size} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path
          d="M12 3c4.5 0 7 4 7 9s-2.5 9-7 9-7-4-7-9 2.5-9 7-9Zm1.5 0c-3 3.5 1 6.5-1.5 9s1.5 5.5-1.5 9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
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
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="5" cy="12" r="1.8" />
    <circle cx="12" cy="12" r="1.8" />
    <circle cx="19" cy="12" r="1.8" />
  </svg>
);

export const SearchIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    aria-hidden="true"
  >
    <path d="m20 20-4.2-4.2M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" strokeLinecap="round" />
  </svg>
);
