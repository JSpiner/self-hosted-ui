import { addons } from 'storybook/manager-api';
import { storybookTheme } from './theme';

// Follows the operating system, as Storybook does by default.
const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;

addons.setConfig({ theme: storybookTheme(prefersDark) });
