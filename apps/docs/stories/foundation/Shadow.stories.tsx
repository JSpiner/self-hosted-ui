import { cssVar, shadows } from '@jspiner/self-hosted-ui/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '파운데이션/Shadow',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '그림자 토큰은 `--shu-shadow-{xs,sm,md,lg,xl}`이에요. 카드처럼 화면에 놓인 면에는 그림자를 쓰지 않고, 메뉴, 모달, 토스트처럼 뜬 면에만 써요. 높이 떠 있을수록 큰 그림자를 써요. 다크모드에서는 그림자가 잘 보이지 않아서, 뜬 면에는 `background-elevated`나 `background-floating`을 함께 써요.',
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
    <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', padding: 24 }}>
      {Object.keys(shadows).map((name) => (
        <div key={name}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 16,
              background: cssVar('color-background-floating'),
              boxShadow: cssVar(`shadow-${name}`),
            }}
          />
          <div style={{ ...caption, marginTop: 12 }}>shadow-{name}</div>
        </div>
      ))}
    </div>
  ),
};
