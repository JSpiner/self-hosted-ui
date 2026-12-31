import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-vite';
import remarkGfm from 'remark-gfm';

const ui = (path: string) => fileURLToPath(new URL(`../../../packages/ui/src/${path}`, import.meta.url));

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.@(ts|tsx)'],
  addons: [
    {
      name: '@storybook/addon-docs',
      // Tables in the guides are GitHub-flavoured Markdown.
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    '@storybook/addon-a11y',
  ],
  // Read the package from source so stories update without rebuilding it.
  viteFinal: (config) => ({
    ...config,
    resolve: {
      ...config.resolve,
      alias: [
        { find: /^@jspiner\/self-hosted-ui\/styles\.css$/, replacement: ui('styles/index.scss') },
        { find: /^@jspiner\/self-hosted-ui\/tokens$/, replacement: ui('tokens/index.ts') },
        { find: /^@jspiner\/self-hosted-ui$/, replacement: ui('index.ts') },
      ],
    },
  }),
};

export default config;
