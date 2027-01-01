import { SegmentedControl } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const periods = [
  { value: 'week', label: '주' },
  { value: 'month', label: '월' },
  { value: 'year', label: '년' },
];

const meta = {
  title: '컴포넌트/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '두 개에서 다섯 개 중 하나를 고르면 화면이 바로 바뀔 때 써요. 기간, 정렬, 보기 방식처럼 같은 내용을 보는 방법을 바꾸는 데 알맞아요.',
      },
    },
    accessibility: '- 라디오 묶음으로 읽히고 화살표 키로 옮겨요.\n- `aria-label`로 무엇을 고르는지 알려 줘요.',
  },
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj;

const box = { maxWidth: 360, display: 'grid', gap: 12 } as const;

export const Basic: Story = { name: '기본', render: () => <SegmentedControl aria-label="기간" items={periods} /> };

export const Size: Story = {
  name: '크기 조정하기',
  render: () => (
    <div style={{ ...box, justifyItems: 'start' }}>
      <SegmentedControl aria-label="기간" items={periods} size="sm" />
      <SegmentedControl aria-label="기간" items={periods} size="md" />
      <SegmentedControl aria-label="기간" items={periods} size="lg" />
    </div>
  ),
};

export const FullWidth: Story = {
  name: '형태',
  render: () => (
    <div style={box}>
      <SegmentedControl aria-label="기간" items={periods} defaultValue="month" fullWidth />
    </div>
  ),
};
