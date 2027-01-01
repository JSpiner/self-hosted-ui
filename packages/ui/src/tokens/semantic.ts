import { type ChromaticFamily, type ColorFamily, type ColorStep, chromaticFamilies } from './palette';

/** A value that differs per theme. A plain string means "same in both". */
export type Themed = string | { light: string; dark: string };

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** Reference to an adaptive palette step, e.g. `ref('grey', 900)` -> `var(--shu-color-grey-900)`. */
export const ref = (family: ColorFamily, step: ColorStep) => `var(--shu-color-${kebab(family)}-${step})`;

const accent = Object.fromEntries(
  chromaticFamilies.flatMap((family) => [
    [`accent-${family}-foreground`, ref(family, 600)],
    [`accent-${family}-background`, ref(family, 50)],
  ]),
) as Record<`accent-${ChromaticFamily}-${'foreground' | 'background'}`, string>;

/**
 * Semantic colour tokens. Components use only these, never palette steps directly.
 * Grouping follows the label / background / fill / line / primary / status model.
 */
export const semanticColors = {
  // Text and icons, strongest to weakest.
  'label-strong': ref('grey', 900),
  'label-normal': ref('grey', 800),
  'label-neutral': ref('grey', 700),
  'label-alternative': ref('grey', 600),
  'label-assistive': ref('grey', 500),
  'label-disable': ref('grey', 400),

  // Surfaces.
  // `alternative` is the canvas a desktop page sits on; `normal` is the paper of panels and controls on it.
  'background-normal': { light: '#ffffff', dark: '#1c1c1c' },
  'background-alternative': { light: '#f6f6f4', dark: '#111111' },
  'background-elevated': { light: '#ffffff', dark: '#232323' },
  'background-elevated-alternative': { light: '#fafaf9', dark: '#2a2a2a' },
  'background-floating': { light: '#ffffff', dark: '#272727' },

  // Translucent fills for controls sitting on any surface.
  'fill-alternative': ref('greyAlpha', 50),
  'fill-normal': ref('greyAlpha', 100),
  'fill-strong': ref('greyAlpha', 200),

  // Borders and dividers. Translucent, so one hairline works on every surface.
  'line-alternative': ref('greyAlpha', 100),
  'line-normal': ref('greyAlpha', 200),
  'line-strong': ref('greyAlpha', 300),

  // The main action colour. It is ink, not a hue: black on light, near-white on dark.
  // A project that has a brand colour overrides these six.
  'primary-normal': ref('grey', 900),
  'primary-hover': ref('grey', 800),
  'primary-pressed': ref('grey', 700),
  'primary-label': { light: '#ffffff', dark: '#141414' },
  'primary-subtle': ref('greyAlpha', 100),
  'primary-subtle-label': ref('grey', 900),

  // The one hue a project owns. It marks what is selected, new or in progress; it is never a button fill.
  // A project overrides these four with its own colour.
  'brand-normal': ref('blue', 500),
  'brand-strong': ref('blue', 600),
  'brand-subtle': ref('blue', 50),
  'brand-label': '#ffffff',

  // Status.
  'status-positive': ref('green', 500),
  'status-positive-subtle': ref('green', 50),
  'status-cautionary': ref('orange', 500),
  'status-cautionary-subtle': ref('orange', 50),
  'status-negative': ref('red', 500),
  'status-negative-subtle': ref('red', 50),
  'status-negative-subtle-label': ref('red', 600),
  'status-info': ref('blue', 500),
  'status-info-subtle': ref('blue', 50),

  ...accent,

  // A surface with the opposite polarity of the page (tooltips, toasts).
  'inverse-background': { light: '#1f1f1f', dark: '#f4f4f4' },
  'inverse-label': { light: '#ffffff', dark: '#141414' },
  'inverse-primary': ref('blue', 400),

  // Never change with the theme.
  'static-white': '#ffffff',
  'static-black': '#000000',

  'material-dimmer': { light: 'rgba(0, 0, 0, 0.32)', dark: 'rgba(0, 0, 0, 0.6)' },

  'interaction-inactive': ref('grey', 400),
  'interaction-disable': ref('grey', 100),

  // Links inside running text, the one place a hue marks something to press.
  link: ref('blue', 600),

  'focus-ring': ref('blue', 500),
} as const satisfies Record<string, Themed>;

export type SemanticColor = keyof typeof semanticColors;

/** Shadows are theme dependent: dark surfaces need a heavier shadow to read. */
export const shadows = {
  // The rest state of a panel on the canvas: barely there, it only lifts the paper off the page.
  xs: {
    light: '0 1px 2px rgba(20, 20, 20, 0.04), 0 6px 20px rgba(20, 20, 20, 0.035)',
    dark: '0 1px 2px rgba(0, 0, 0, 0.4)',
  },
  sm: { light: '0 1px 2px rgba(0, 0, 0, 0.05)', dark: '0 1px 2px rgba(0, 0, 0, 0.4)' },
  md: {
    light: '0 4px 16px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04)',
    dark: '0 4px 12px rgba(0, 0, 0, 0.48), 0 1px 2px rgba(0, 0, 0, 0.32)',
  },
  lg: {
    light: '0 8px 28px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.04)',
    dark: '0 8px 24px rgba(0, 0, 0, 0.56), 0 2px 4px rgba(0, 0, 0, 0.32)',
  },
  xl: {
    light: '0 20px 48px rgba(0, 0, 0, 0.16), 0 4px 8px rgba(0, 0, 0, 0.05)',
    dark: '0 16px 40px rgba(0, 0, 0, 0.64), 0 4px 8px rgba(0, 0, 0, 0.4)',
  },
} as const satisfies Record<string, Themed>;
