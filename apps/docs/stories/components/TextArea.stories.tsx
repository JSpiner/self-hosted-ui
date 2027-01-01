import { TextArea } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/TextArea',
  component: TextArea,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: '여러 줄의 글을 입력받아요.' } },
    accessibility: '- `Field`로 감싸거나 `aria-label`을 줘요.',
  },
} satisfies Meta<typeof TextArea>;
export default meta;
type Story = StoryObj;

const box = { maxWidth: 360, display: 'grid', gap: 12 } as const;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <div style={box}>
      <TextArea aria-label="메모" placeholder="메모" />
    </div>
  ),
};

export const AutoGrow: Story = {
  name: '내용에 맞춰 늘어나기',
  parameters: {
    docs: {
      description: {
        story: '`autoGrow`를 주면 스크롤 대신 높이가 늘어나요. 지원하지 않는 브라우저에서는 `rows` 높이로 고정돼요.',
      },
    },
  },
  render: () => (
    <div style={box}>
      <TextArea aria-label="메모" autoGrow rows={2} placeholder="길게 써 보세요" />
    </div>
  ),
};

export const Invalid: Story = {
  name: '오류 상태',
  render: () => (
    <div style={box}>
      <TextArea aria-label="메모" invalid defaultValue="너무 짧아요" />
    </div>
  ),
};

export const Size: Story = {
  name: '크기 조정하기',
  parameters: { docs: { description: { story: '`lg`는 `lg` 입력창과 나란히 쓰는 터치 화면용이에요.' } } },
  render: () => (
    <div style={box}>
      <TextArea aria-label="메모" size="md" placeholder="md" />
      <TextArea aria-label="메모" size="lg" placeholder="lg" />
    </div>
  ),
};
