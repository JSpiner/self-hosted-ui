import { cssVar, typographyPx } from '@jspiner/self-hosted-ui/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '파운데이션/Typography',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '글자 크기는 t1(가장 큼)부터 t7까지 일곱 단계가 기본이에요. st1부터 st11은 그 사이의 단계예요. `Text` 컴포넌트의 `level`이나 `--shu-typo-{단계}-size`, `--shu-typo-{단계}-line-height` 변수로 써요.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Scale: Story = {
  name: '전체 보기',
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
