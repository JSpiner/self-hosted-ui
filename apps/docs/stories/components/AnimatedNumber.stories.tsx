import { AnimatedNumber, Button, Text } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Row } from '../helpers';

const meta = {
  title: '컴포넌트/AnimatedNumber',
  component: AnimatedNumber,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '값이 바뀌면 숫자가 자리별로 굴러서 새 값이 돼요. 잔액이나 합계처럼 바뀌는 수치에 써요.',
      },
    },
    accessibility:
      '- 스크린 리더에는 굴러가는 숫자가 아니라 완성된 숫자가 읽혀요.\n- 움직임 줄이기 설정에서는 바로 바뀌어요.',
  },
} satisfies Meta<typeof AnimatedNumber>;
export default meta;
type Story = StoryObj;

export const Basic: Story = {
  name: '기본',
  render: function Render() {
    const [value, setValue] = useState(128400);
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Text as="p" level="t3" weight="semibold" color="strong">
          <AnimatedNumber value={value} />원
        </Text>
        <Row>
          <Button variant="weak" size="md" onClick={() => setValue((v) => v + 12345)}>
            + 12,345
          </Button>
          <Button variant="weak" color="neutral" size="md" onClick={() => setValue((v) => Math.max(0, v - 98765))}>
            − 98,765
          </Button>
        </Row>
      </div>
    );
  },
};

export const Format: Story = {
  name: '형식 정하기',
  parameters: { docs: { description: { story: '`format`은 `Intl.NumberFormat`의 옵션이에요.' } } },
  render: () => (
    <Text as="p" level="t3" weight="semibold" color="strong">
      <AnimatedNumber value={0.274} format={{ style: 'percent', maximumFractionDigits: 1 }} />
    </Text>
  ),
};
