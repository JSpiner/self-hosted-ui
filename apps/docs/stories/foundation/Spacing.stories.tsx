import { cssVar, space } from '@jspiner/self-hosted-ui/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '파운데이션/Spacing',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '간격 토큰은 `--shu-space-{숫자}`이고 숫자는 픽셀 기준 크기예요. 실제 값은 rem이라 사용자가 글자 크기를 키우면 함께 커져요. 어디에 어떤 간격을 쓰는지는 가이드의 "간격과 레이아웃"에 있어요.',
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
    <div style={{ display: 'grid', gap: 8 }}>
      {Object.keys(space).map((step) => (
        <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <code style={{ ...caption, width: 90 }}>space-{step}</code>
          <div style={{ width: cssVar(`space-${step}`), height: 16, background: cssVar('color-primary-normal') }} />
        </div>
      ))}
    </div>
  ),
};
