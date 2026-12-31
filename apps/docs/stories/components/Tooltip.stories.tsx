import { Button, IconButton, Tooltip } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeartIcon, Row } from '../helpers';

const meta = {
  title: '컴포넌트/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: '마우스를 올리거나 키보드 초점이 갔을 때 짧은 설명을 보여 줘요.' } },
    accessibility:
      '- 키보드 초점으로도 나타나요.\n- 터치 화면에서는 볼 수 없어요. 없어도 되는 보충 설명만 넣고, 꼭 필요한 내용은 화면에 쓰거나 `Popover`를 써요.',
  },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <Tooltip content="좋아요">
      <IconButton aria-label="좋아요" variant="fill">
        <HeartIcon />
      </IconButton>
    </Tooltip>
  ),
};

export const Side: Story = {
  name: '위치 정하기',
  render: () => (
    <Row style={{ padding: 32 }}>
      {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
        <Tooltip key={side} content={side} side={side}>
          <Button variant="weak" color="neutral" size="md">
            {side}
          </Button>
        </Tooltip>
      ))}
    </Row>
  ),
};
