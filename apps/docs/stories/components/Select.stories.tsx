import { Select } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const banks = [
  { value: 'a', label: '가나은행' },
  { value: 'b', label: '다라은행' },
  { value: 'c', label: '마바은행', disabled: true },
];

const meta = {
  title: '컴포넌트/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: '목록에서 하나를 골라요. 선택지가 여섯 개 이상이거나 자리가 좁을 때 써요.' } },
    accessibility:
      '- 화살표 키로 이동하고 Enter로 골라요. 글자를 치면 그 글자로 시작하는 항목으로 가요.\n- `Field`로 감싸거나 `aria-label`을 줘요.',
  },
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj;

const box = { maxWidth: 360, display: 'grid', gap: 12 } as const;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <div style={box}>
      <Select aria-label="은행" items={banks} placeholder="은행 선택" />
    </div>
  ),
};

export const Controlled: Story = {
  name: '상태를 바깥에서 관리하기',
  render: function Render() {
    const [value, setValue] = useState('b');
    return (
      <div style={box}>
        <Select aria-label="은행" items={banks} value={value} onValueChange={setValue} />
      </div>
    );
  },
};

export const Size: Story = {
  name: '크기 조정하기',
  render: () => (
    <div style={box}>
      <Select aria-label="은행" items={banks} size="sm" placeholder="sm" />
      <Select aria-label="은행" items={banks} size="md" placeholder="md" />
      <Select aria-label="은행" items={banks} size="lg" placeholder="lg" />
    </div>
  ),
};

export const Disabled: Story = {
  name: '비활성화하기',
  render: () => (
    <div style={box}>
      <Select aria-label="은행" items={banks} disabled placeholder="은행 선택" />
    </div>
  ),
};
