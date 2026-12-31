/** Theme-independent tokens: typography, spacing, radius, motion, layering. */

const rem = (px: number) => `${px / 16}rem`;

export const fontFamily = {
  sans: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Segoe UI", Roboto, "Noto Sans KR", "Malgun Gothic", sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
  mono: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
} as const;

export const fontWeight = { light: 300, regular: 400, medium: 500, semibold: 600, bold: 700 } as const;

/**
 * Type scale in px as [font size, line height].
 * t1–t7 are the main levels; st1–st13 are the in-between steps.
 */
export const typographyPx = {
  t1: [30, 40],
  st1: [29, 38],
  st2: [28, 37],
  st3: [27, 36],
  t2: [26, 35],
  st4: [25, 34],
  st5: [24, 33],
  st6: [23, 32],
  t3: [22, 31],
  st7: [21, 30],
  t4: [20, 29],
  st8: [19, 28],
  st9: [18, 27],
  t5: [17, 25.5],
  st10: [16, 24],
  t6: [15, 22.5],
  st11: [14, 21],
  t7: [13, 19.5],
  st12: [12, 18],
  st13: [11, 16.5],
} as const satisfies Record<string, readonly [size: number, lineHeight: number]>;

export type TypographyLevel = keyof typeof typographyPx;

const spaceSteps = [0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64] as const;
export type SpaceStep = (typeof spaceSteps)[number];
export const space = Object.fromEntries(spaceSteps.map((px) => [px, rem(px)])) as Record<SpaceStep, string>;

export const radius = {
  xs: rem(4),
  sm: rem(6),
  md: rem(8),
  lg: rem(12),
  xl: rem(16),
  '2xl': rem(24),
  full: '9999px',
} as const;

/** Durations are named by what moves, not by speed, so one role can be retuned everywhere. */
export const duration = {
  feedback: '0.2s',
  fade: '0.2s',
  disclosure: '0.2s',
  'disclosure-exit': '0.14s',
  surface: '0.26s',
  'surface-exit': '0.24s',
  sheet: '0.26s',
  'sheet-exit': '0.33s',
  move: '0.3s',
} as const;

export const easing = {
  standard: 'ease',
  exit: 'ease-in',
  emphasized: 'cubic-bezier(0.32, 0.72, 0, 1)',
  linear: 'linear',
} as const;

export const zIndex = { base: 0, raised: 10, overlay: 1000, modal: 1400, toast: 1800 } as const;

/** Min-width breakpoints in px. Media queries cannot read CSS variables, so use these from JS or Sass. */
export const breakpoints = { sm: 480, md: 768, lg: 1280, xl: 1600 } as const;

export const misc = {
  'border-width': '1px',
  'focus-ring-width': '2px',
  'focus-ring-offset': '2px',
  'touch-target-min': '44px',
} as const;

export const typography = Object.fromEntries(
  Object.entries(typographyPx).map(([level, [size, lineHeight]]) => [
    level,
    { fontSize: rem(size), lineHeight: rem(lineHeight) },
  ]),
) as Record<TypographyLevel, { fontSize: string; lineHeight: string }>;
