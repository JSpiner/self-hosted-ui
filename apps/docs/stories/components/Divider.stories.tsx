import { Divider, Text } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/Divider',
  component: Divider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '내용을 나누는 선이에요. 항목 사이에는 얇은 선을, 화면의 섹션 사이에는 두꺼운 띠를 써요.',
      },
    },
    accessibility: '- 구분선(`separator`)으로 읽혀요. 장식일 뿐이라면 `aria-hidden`을 줘요.',
  },
} satisfies Meta<typeof Divider>;
export default meta;
type Story = StoryObj;

const box = { maxWidth: 360, display: 'grid', gap: 12 } as const;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <div style={box}>
      <Text>위</Text>
      <Divider />
      <Text>아래</Text>
    </div>
  ),
};

export const Inset: Story = {
  name: '양옆 여백 주기',
  render: () => (
    <div style={box}>
      <Divider inset="20px" />
    </div>
  ),
};

export const Section: Story = {
  name: '섹션 나누기',
  render: () => (
    <div style={box}>
      <Text>계정</Text>
      <Divider variant="section" />
      <Text>정보</Text>
    </div>
  ),
};

export const Vertical: Story = {
  name: '세로 방향',
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Text>왼쪽</Text>
      <Divider orientation="vertical" />
      <Text>오른쪽</Text>
    </div>
  ),
};
