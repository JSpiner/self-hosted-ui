import type { CSSProperties, ReactNode } from 'react';

export const Row = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', ...style }}>{children}</div>
);

export const Stack = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div style={{ display: 'grid', gap: 16, ...style }}>{children}</div>
);

/** A phone-width frame for mobile patterns. */
export const Phone = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      width: 375,
      maxWidth: '100%',
      border: '1px solid var(--shu-color-line-normal)',
      borderRadius: 24,
      overflow: 'hidden',
      background: 'var(--shu-color-background-normal)',
    }}
  >
    {children}
  </div>
);

export const HeartIcon = () => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <path
      d="M10 16.5S3.5 12.6 3.5 7.9A3.4 3.4 0 0 1 10 6.4a3.4 3.4 0 0 1 6.5 1.5c0 4.7-6.5 8.6-6.5 8.6z"
      strokeLinejoin="round"
    />
  </svg>
);

export const BackIcon = () => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <path d="M12.5 5l-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Avatar = ({ label }: { label: string }) => (
  <span
    aria-hidden="true"
    style={{
      display: 'grid',
      placeItems: 'center',
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'var(--shu-color-primary-subtle)',
      color: 'var(--shu-color-primary-subtle-label)',
      fontWeight: 600,
    }}
  >
    {label}
  </span>
);
