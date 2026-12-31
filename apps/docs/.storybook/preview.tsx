// Loaded the way an app loads it: one explicit stylesheet import.
import '@jspiner/self-hosted-ui/styles.css';
import { applyTheme } from '@jspiner/self-hosted-ui';
import type { Preview } from '@storybook/react-vite';
import { useEffect } from 'react';

const preview: Preview = {
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    options: { storySort: { order: ['Welcome', 'Guides', 'Foundation', 'Components'] } },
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
