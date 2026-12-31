import { create } from 'storybook/theming/create';

const fontBase =
  '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Segoe UI", sans-serif';

/** Storybook's own chrome, in the same neutral greys as the design system so the docs read as one thing. */
export const storybookTheme = (dark: boolean) =>
  create({
    base: dark ? 'dark' : 'light',
    brandTitle: '디자인 시스템',
    brandUrl: './',
    fontBase,
    colorPrimary: dark ? '#fafafa' : '#0d0d0d',
    colorSecondary: dark ? '#808080' : '#474747',
    appBg: dark ? '#141414' : '#f7f7f7',
    appContentBg: dark ? '#1a1a1a' : '#ffffff',
    appPreviewBg: dark ? '#1a1a1a' : '#ffffff',
    appBorderColor: dark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
    appBorderRadius: 8,
    textColor: dark ? '#e5e5e5' : '#2a2a2a',
    textMutedColor: dark ? '#a3a3a3' : '#6b6b6b',
    textInverseColor: dark ? '#141414' : '#ffffff',
    barBg: dark ? '#1a1a1a' : '#ffffff',
    barTextColor: dark ? '#a3a3a3' : '#6b6b6b',
    barSelectedColor: dark ? '#fafafa' : '#0d0d0d',
    barHoverColor: dark ? '#fafafa' : '#0d0d0d',
    inputBg: dark ? '#1a1a1a' : '#ffffff',
    inputBorder: dark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.16)',
    inputTextColor: dark ? '#e5e5e5' : '#2a2a2a',
    inputBorderRadius: 8,
  });
