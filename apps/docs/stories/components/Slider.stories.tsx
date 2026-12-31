import { Slider, Text } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const meta = {
  title: '컴포넌트/Slider',
  component: Slider,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: '범위 안의 숫자를 끌어서 골라요. 정확한 값이 중요하면 숫자 입력을 함께 둬요.' } },
    accessibility: '- `aria-label`은 필수예요.\n- 화살표 키로 한 단계씩, Home과 End로 양 끝으로 움직여요.',
  },
} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj;

const box = { maxWidth: 360, display: 'grid', gap: 12 } as const;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <div style={box}>
      <Slider aria-label="음량" defaultValue={40} />
    </div>
  ),
};

export const Controlled: Story = {
  name: '값 보여 주기',
  render: function Render() {
    const [value, setValue] = useState(30);
    return (
      <div style={box}>
        <Slider aria-label="밝기" value={value} onValueChange={setValue} />
        <Text color="alternative">밝기 {value}</Text>
      </div>
    );
  },
};

export const Step: Story = {
  name: '범위와 단계 정하기',
  render: () => (
    <div style={box}>
      <Slider aria-label="인원" min={1} max={10} step={1} defaultValue={4} />
    </div>
  ),
};

export const Disabled: Story = {
  name: '비활성화하기',
  render: () => (
    <div style={box}>
      <Slider aria-label="음량" defaultValue={40} disabled />
    </div>
  ),
};
