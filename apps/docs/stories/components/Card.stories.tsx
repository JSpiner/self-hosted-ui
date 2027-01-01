import { Button, Card, Field, Text, TextInput } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

const meta = {
  title: '컴포넌트/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '캔버스(`background-alternative`) 위에 놓는 종이 한 장이에요. 목록 하나, 폼 하나, 대상 하나처럼 일의 한 덩어리를 담아요.',
      },
    },
    accessibility:
      '- 카드 자체는 뜻이 없는 상자예요. 구역으로 읽혀야 하면 `as="section"`으로 쓰고 안에 제목을 넣어요.\n- 카드 전체를 누르게 하려면 안의 제목을 링크로 만들어요.',
  },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj;

const Canvas = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      display: 'grid',
      gap: 16,
      maxWidth: 520,
      padding: 24,
      borderRadius: 12,
      background: 'var(--shu-color-background-alternative)',
    }}
  >
    {children}
  </div>
);

export const Basic: Story = {
  name: '기본',
  render: () => (
    <Canvas>
      <Card as="section">
        <div style={{ display: 'grid', gap: 20 }}>
          <Text as="h3" level="t5" weight="semibold" color="strong">
            배송
          </Text>
          <Field label="배송비">
            <TextInput defaultValue="3000" trailing="원" inputMode="numeric" />
          </Field>
          <div>
            <Button>저장</Button>
          </div>
        </div>
      </Card>
    </Canvas>
  ),
};

export const Padding: Story = {
  name: '안쪽 여백',
  parameters: {
    docs: {
      description: {
        story:
          '`lg`(24px)가 기본이에요. 좁은 카드에는 `md`(16px)를, 표나 행 목록처럼 가장자리까지 닿아야 하는 내용에는 `none`을 써요.',
      },
    },
  },
  render: () => (
    <Canvas>
      <Card padding="lg">lg</Card>
      <Card padding="md">md</Card>
      <Card padding="none">none</Card>
    </Canvas>
  ),
};

export const Flat: Story = {
  name: '카드 안에서 나누기',
  parameters: {
    docs: {
      description: {
        story:
          '카드 안에 카드를 넣지 않아요. 안에서 한 묶음을 따로 보여 줘야 하면 테두리가 없는 `variant="flat"`을 써요.',
      },
    },
  },
  render: () => (
    <Canvas>
      <Card>
        <div style={{ display: 'grid', gap: 16 }}>
          <Text as="h3" level="t5" weight="semibold" color="strong">
            주문 20430
          </Text>
          <Card variant="flat" padding="md">
            <Text level="st10" color="alternative">
              택배사
            </Text>
            <Text as="div" level="t6" weight="medium" color="strong">
              CJ대한통운 · 상자 2개
            </Text>
          </Card>
        </div>
      </Card>
    </Canvas>
  ),
};
