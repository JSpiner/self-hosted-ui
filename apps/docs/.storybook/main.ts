import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-vite';
import remarkGfm from 'remark-gfm';

const ui = (path: string) => fileURLToPath(new URL(`../../../packages/ui/src/${path}`, import.meta.url));

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  // The sidebar order. In this Storybook version it is set here, not in preview parameters.
  storySorts: [
    {
      order: [
        '소개',
        '시작하기',
        '샘플',
        '파운데이션',
        ['Colors', 'Typography', 'Spacing', 'Radius', 'Shadow', 'Motion'],
        '컴포넌트',
        '유틸리티',
        '가이드',
        [
          '디자인 원칙',
          'AI스럽지 않게 만들기',
          '글쓰기',
          '상태와 데이터',
          '컴포넌트 고르기',
          '공통 컴포넌트로 올리기',
          '색상 쓰는 법',
          '타이포그래피',
          '간격과 레이아웃',
          '모션',
          '접근성',
        ],
      ],
    },
  ],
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
