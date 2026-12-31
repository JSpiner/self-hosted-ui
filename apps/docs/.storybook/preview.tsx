// Loaded the way an app loads it: one explicit stylesheet import.
import '@jspiner/self-hosted-ui/styles.css';
import { applyTheme } from '@jspiner/self-hosted-ui';
import type { Preview } from '@storybook/react-vite';
import { useEffect } from 'react';
import { themes } from 'storybook/theming';
import { DocsPage } from './DocsPage';

// The docs chrome follows the operating system, like the manager and the default 'System' theme.
const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;

const preview: Preview = {
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    docs: { page: DocsPage, theme: prefersDark ? themes.dark : themes.light },
  },
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: {
        title: 'Theme',
        icon: 'contrast',
        items: [
          { value: 'system', title: 'System' },
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'system' },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme;
      useEffect(() => applyTheme(theme), [theme]);
      return <Story />;
    },
  ],
};

export default preview;
