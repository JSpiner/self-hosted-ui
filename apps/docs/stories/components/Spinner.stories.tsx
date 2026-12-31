import { Spinner } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Row } from '../helpers';

const meta = {
  title: '컴포넌트/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '얼마나 걸릴지 모르는 짧은 기다림을 보여 줘요. 내용의 모양을 안다면 `Skeleton`이, 진행률을 안다면 `ProgressBar`가 나아요.',
      },
    },
    accessibility:
      '- `label`이 스크린 리더에 읽혀요. 기본값은 "불러오는 중"이에요.\n- 옆에 이미 같은 뜻의 글이 있으면 `label={null}`로 중복을 없애요.',
  },
} satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj;

export const Basic: Story = { name: '기본', render: () => <Spinner /> };

export const Size: Story = {
  name: '크기 조정하기',
  render: () => (
    <Row>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </Row>
  ),
};

export const Color: Story = {
  name: '색상',
  parameters: { docs: { description: { story: '글자색을 따라가요. 바깥 요소의 `color`로 바꿔요.' } } },
  render: () => (
    <span style={{ color: 'var(--shu-color-primary-normal)' }}>
      <Spinner label="결제하는 중" />
    </span>
  ),
};
