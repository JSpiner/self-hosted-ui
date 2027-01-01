import { Badge, type BadgeColor, Text } from '@jspiner/self-hosted-ui';
import { type ReactNode, useEffect, useState } from 'react';
import { type JobStatus, jobStatusLabel, type Progress, progressLabel, staffName } from './data';

/** True while the window matches the query. Used where the layout changes what a control does, not only how it looks. */
export function useMedia(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

/** The same breakpoints as inbox.css. */
export const media = {
  /** List and thread side by side. */
  split: '(min-width: 768px)',
  /** Room for the customer column beside the thread. */
  wide: '(min-width: 1280px)',
};

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="inbox-empty">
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

/** A person as the first letter of their name, on the same grey for everyone. */
export function Initial({ staffId }: { staffId: string }) {
  const name = staffName(staffId);
  return (
    <span className="inbox-initial">
      <span aria-hidden="true">{name.slice(0, 1)}</span>
      <span className="inbox-sr-only">담당 {name}</span>
    </span>
  );
}

const progressColor: Record<Progress, BadgeColor> = { waiting: 'orange', answered: 'blue', resolved: 'grey' };

/** Whose turn it is, as a dot and a word. */
export function ProgressBadge({ progress }: { progress: Progress }) {
  return (
    <Badge dot color={progressColor[progress]}>
      {progressLabel[progress]}
    </Badge>
  );
}

const jobColor: Record<JobStatus, BadgeColor> = {
  received: 'grey',
  diagnosing: 'orange',
  repairing: 'blue',
  ready: 'green',
  done: 'grey',
};

export function JobBadge({ status }: { status: JobStatus }) {
  return (
    <Badge dot color={jobColor[status]}>
      {jobStatusLabel[status]}
    </Badge>
  );
}

// One icon style for the whole screen: 16px, 1.5 stroke, round ends, drawn in the current text colour.
const icon = (path: string) => () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-hidden="true"
  >
    <path d={path} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SearchIcon = icon('m20 20-4.2-4.2M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z');
export const BackIcon = icon('m15 5-7 7 7 7');
export const ChevronDownIcon = icon('m6 9 6 6 6-6');
export const CloseIcon = icon('M6 6l12 12M18 6 6 18');
export const CheckIcon = icon('m5 12.5 4.5 4.5L19 7');
/** Three dots. Drawn as small rings of the same stroke so they weigh the same as the line icons. */
export const DotsIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-hidden="true"
  >
    <circle cx="5" cy="12" r="0.75" />
    <circle cx="12" cy="12" r="0.75" />
    <circle cx="19" cy="12" r="0.75" />
  </svg>
);
/** A window with its right column marked: opens and closes the customer column. */
export const PanelIcon = icon('M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm10 0v16');
export const ClipIcon = icon(
  'm20 11.5-8.2 8.2a5 5 0 0 1-7-7l8.5-8.6a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.6a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8',
);
