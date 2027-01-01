/** Theme-independent tokens: typography, spacing, radius, motion, layering. */

const rem = (px: number) => `${px / 16}rem`;

export const fontFamily = {
  sans: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Segoe UI", Roboto, "Noto Sans KR", "Malgun Gothic", sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
  mono: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
} as const;

export const fontWeight = { light: 300, regular: 400, medium: 500, semibold: 600, bold: 700 } as const;

/**
 * Type scale in px as [font size, line height].
 * t1–t7 are the main levels, on a 2px/4px ladder; st1–st11 are the odd sizes in between.
 */
export const typographyPx = {
  t1: [28, 36],
  st1: [27, 35],
  st2: [26, 34],
  st3: [25, 33],
  t2: [24, 32],
  st4: [23, 31],
  st5: [22, 30],
  st6: [21, 29],
  t3: [20, 28],
  st7: [19, 27],
  t4: [18, 26],
  st8: [17, 25],
  t5: [16, 24],
  st9: [15, 22],
  t6: [14, 20],
  st10: [13, 18],
  t7: [12, 16],
  st11: [11, 14],
} as const satisfies Record<string, readonly [size: number, lineHeight: number]>;

export type TypographyLevel = keyof typeof typographyPx;

const spaceSteps = [0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64] as const;
export type SpaceStep = (typeof spaceSteps)[number];
export const space = Object.fromEntries(spaceSteps.map((px) => [px, rem(px)])) as Record<SpaceStep, string>;

export const radius = {
  xs: rem(4),
  sm: rem(6),
  md: rem(8),
  lg: rem(10),
  xl: rem(12),
  '2xl': rem(16),
  full: '9999px',
} as const;

/** Durations are named by what moves, not by speed, so one role can be retuned everywhere. */
export const duration = {
  feedback: '0.12s',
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
  // Letter spacing for titles (18px and up).
  'tracking-tight': '-0.015em',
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
