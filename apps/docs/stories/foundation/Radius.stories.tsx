import { cssVar, radius } from '@jspiner/self-hosted-ui/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '파운데이션/Radius',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '반경 토큰은 `--shu-radius-{이름}`이에요. 면이 클수록 큰 반경을 써요. 체크박스는 xs, 배지와 메뉴 항목은 sm, 버튼과 입력창은 md, 메뉴와 토스트는 lg, 카드는 xl, 모달과 바텀시트는 2xl이에요.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const caption = { fontSize: 12, color: cssVar('color-label-alternative') } as const;

export const All: Story = {
  name: '전체 보기',
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      {Object.keys(radius).map((name) => (
        <div key={name}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: cssVar(`radius-${name}`),
              background: cssVar('color-primary-subtle'),
              border: `1px solid ${cssVar('color-line-normal')}`,
            }}
          />
          <div style={caption}>radius-{name}</div>
        </div>
      ))}
    </div>
  ),
};
