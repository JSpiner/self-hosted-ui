import { cssVar, typographyPx } from '@jspiner/self-hosted-ui/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = { title: 'Foundation/Typography' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Scale: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {Object.entries(typographyPx).map(([level, [size, lineHeight]]) => (
        <div key={level} style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
          <code style={{ width: 110, fontSize: 12, color: cssVar('color-label-alternative') }}>
            {level} · {size}/{lineHeight}
          </code>
          <span
            style={{
              fontSize: cssVar(`typo-${level}-size`),
              lineHeight: cssVar(`typo-${level}-line-height`),
              color: cssVar('color-label-strong'),
            }}
          >
            다람쥐 헌 쳇바퀴에 타고파 The quick brown fox 0123
          </span>
        </div>
      ))}
    </div>
  ),
};
