import { BottomCTA, Button } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Phone } from '../helpers';

const meta = {
  title: '컴포넌트/BottomCTA',
  component: BottomCTA,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '화면의 주요 행동을 아래쪽에 둬요. 엄지가 닿는 자리이고, 화면마다 같은 자리에 있어 찾기 쉬워요.\n\n기본은 화면 아래에 고정(`fixed`)돼요. 아래 예제는 문서 안에 보여 주려고 고정을 껐어요.',
      },
    },
    accessibility:
      '- 기기의 아래쪽 안전 영역만큼 자동으로 여백이 생겨요.\n- 고정된 막대에 내용이 가려지지 않도록 같은 높이의 빈 공간이 함께 생겨요.',
  },
} satisfies Meta<typeof BottomCTA>;
export default meta;
type Story = StoryObj;

export const Single: Story = {
  name: 'Single',
  render: () => (
    <Phone>
      <BottomCTA fixed={false}>
        <Button size="xl">다음</Button>
      </BottomCTA>
    </Phone>
  ),
};

export const Double: Story = {
  name: 'Double',
  render: () => (
    <Phone>
      <BottomCTA fixed={false}>
        <Button size="xl" variant="weak" color="neutral">
          취소
        </Button>
        <Button size="xl">저장</Button>
      </BottomCTA>
    </Phone>
  ),
};
