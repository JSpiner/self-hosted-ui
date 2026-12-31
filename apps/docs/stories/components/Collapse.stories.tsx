import { Button, Collapse, Text } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const meta = {
  title: '컴포넌트/Collapse',
  component: Collapse,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: '내용을 접었다 펴요. 내용의 높이를 재지 않고도 자연스러운 높이까지 펼쳐져요.' } },
    accessibility:
      '- 닫힌 동안에는 키보드와 스크린 리더가 안쪽 내용에 닿지 않아요.\n- 여닫는 버튼에 `aria-expanded`를 줘서 상태를 알려요.',
  },
} satisfies Meta<typeof Collapse>;
export default meta;
type Story = StoryObj;

export const Basic: Story = {
  name: '기본',
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ maxWidth: 360, display: 'grid', gap: 12 }}>
        <Button variant="weak" color="neutral" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? '접기' : '자세히 보기'}
        </Button>
        <Collapse open={open}>
          <Text as="p" color="alternative">
            다른 은행으로 보낼 때는 건당 500원의 수수료가 들어요. 한 달에 열 번까지는 무료예요.
          </Text>
        </Collapse>
      </div>
    );
  },
};
