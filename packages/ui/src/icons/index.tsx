import type { SVGProps } from 'react';

/** Internal icons used by components. 1em square, drawn in the current text colour. */
const base = {
  width: '1em',
  height: '1em',
  viewBox: '0 0 20 20',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

type IconProps = SVGProps<SVGSVGElement>;

export const CloseIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M5 5l10 10M15 5L5 15" />
  </svg>
);

export const CheckIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M4 10.5l4 4 8-8.5" />
  </svg>
);

export const ChevronDownIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M5 7.5l5 5 5-5" />
  </svg>
);

export const ChevronLeftIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M12.5 5l-5 5 5 5" />
  </svg>
);

export const ChevronRightIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M7.5 5l5 5-5 5" />
  </svg>
);
