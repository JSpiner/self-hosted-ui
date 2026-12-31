import { Skeleton } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: '불러오는 동안 내용이 들어올 자리를 미리 보여 줘요. 내용의 모양을 알고 있을 때 써요.' },
    },
    accessibility:
      '- 스크린 리더에는 숨겨져 있어요. 불러오는 영역에 `aria-busy="true"`를 줘서 진행 중임을 알려요.\n- 움직임 줄이기 설정에서는 반짝임이 멈춰요.',
  },
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj;

export const Basic: Story = { name: '기본', render: () => <Skeleton width={200} height={20} /> };

export const Variant: Story = {
  name: '형태',
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', maxWidth: 360 }}>
      <Skeleton variant="circle" width={40} />
      <div style={{ flex: 1 }}>
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" />
        <Skeleton height={96} radius={12} style={{ marginTop: 8 }} />
      </div>
    </div>
  ),
};
