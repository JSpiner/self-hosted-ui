import { IconButton, TopBar } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { BackIcon, HeartIcon, Phone } from '../helpers';

const meta = {
  title: '컴포넌트/TopBar',
  component: TopBar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: '화면 맨 위의 막대예요(`TopBar`). 왼쪽에 이동, 가운데에 제목, 오른쪽에 행동을 둬요.' },
    },
    accessibility:
      '- 제목은 화면의 h1으로 읽혀요.\n- 뒤로 가기 같은 아이콘 버튼에는 `aria-label`을 줘요.\n- 기기의 위쪽 안전 영역만큼 자동으로 여백이 생겨요.',
  },
} satisfies Meta<typeof TopBar>;
export default meta;
type Story = StoryObj;

const back = (
  <IconButton aria-label="뒤로">
    <BackIcon />
  </IconButton>
);

export const Basic: Story = {
  name: '기본',
  render: () => (
    <Phone>
      <TopBar sticky={false} title="설정" />
    </Phone>
  ),
};

export const Leading: Story = {
  name: '왼쪽 영역',
  render: () => (
    <Phone>
      <TopBar sticky={false} title="설정" leading={back} />
    </Phone>
  ),
};

export const Trailing: Story = {
  name: '오른쪽 영역',
  render: () => (
    <Phone>
      <TopBar
        sticky={false}
        title="상품"
        leading={back}
        trailing={
          <IconButton aria-label="좋아요">
            <HeartIcon />
          </IconButton>
        }
      />
    </Phone>
  ),
};
