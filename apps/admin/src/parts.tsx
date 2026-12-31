import { Badge, Text } from '@jspiner/self-hosted-ui';
import type { ReactNode } from 'react';
import { type Order, statusLabel } from './data';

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

export function Section({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="admin-section">
      <div className="admin-section-head">
        <div>
          <Text as="h2" level="t5" weight="semibold" color="strong">
            {title}
          </Text>
          {description && (
            <Text as="p" level="t6" color="alternative">
              {description}
            </Text>
          )}
        </div>
        {action}
      </div>
      {children}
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
        <Text as="p" level="t6" color="alternative">
          {children}
        </Text>
      )}
    </div>
  );
}

/**
 * Only a new order gets a badge: it is the one state that waits on the person reading the list.
 * Everything else is plain text, and a closed order is grey.
 */
export function StatusText({ status }: { status: Order['status'] }) {
  if (status === 'paid') return <Badge color="blue">{statusLabel[status]}</Badge>;
  return (
    <Text level="t6" color={status === 'done' || status === 'cancelled' ? 'alternative' : 'normal'}>
      {statusLabel[status]}
    </Text>
  );
}

export const DotsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="5" cy="12" r="1.8" />
    <circle cx="12" cy="12" r="1.8" />
    <circle cx="19" cy="12" r="1.8" />
  </svg>
);
