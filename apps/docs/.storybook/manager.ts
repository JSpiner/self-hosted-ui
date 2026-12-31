import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;

addons.setConfig({
  theme: create({
    // Follows the operating system, as Storybook does by default.
    base: prefersDark ? 'dark' : 'light',
    brandTitle: '디자인 시스템',
    brandUrl: './',
  }),
});
