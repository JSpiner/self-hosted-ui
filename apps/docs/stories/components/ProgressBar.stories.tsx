import { ProgressBar } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/Progress Bar',
  component: ProgressBar,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: '작업이 얼마나 진행됐는지 보여 줘요.' } },
    accessibility: '- `aria-label`은 필수예요. 무엇이 진행되는지 알려 줘요.\n- 현재 값이 스크린 리더에 읽혀요.',
  },
} satisfies Meta<typeof ProgressBar>;
export default meta;
type Story = StoryObj;

const box = { maxWidth: 360, display: 'grid', gap: 16 } as const;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <div style={box}>
      <ProgressBar aria-label="업로드" value={64} />
    </div>
  ),
};

export const Size: Story = {
  name: '크기 조정하기',
  render: () => (
    <div style={box}>
      <ProgressBar aria-label="업로드" value={40} size="sm" />
      <ProgressBar aria-label="업로드" value={40} size="md" />
    </div>
  ),
};

export const Indeterminate: Story = {
  name: '진행률을 모를 때',
  parameters: { docs: { description: { story: '`value`에 `null`을 주면 끝을 알 수 없는 진행 상태를 보여 줘요.' } } },
  render: () => (
    <div style={box}>
      <ProgressBar aria-label="처리 중" value={null} />
    </div>
  ),
};

export const Color: Story = {
  name: '색상',
  parameters: {
    docs: {
      description: {
        story:
          '`brand`는 프로젝트의 색이에요. 상태 색은 막대 자체가 그 상태를 알릴 때만 써요. 예를 들어 남은 양보다 많이 쓸 때 `negative`예요.',
      },
    },
  },
  render: () => (
    <div style={box}>
      <ProgressBar aria-label="저장 공간" value={40} />
      <ProgressBar aria-label="저장 공간" value={40} color="brand" />
      <ProgressBar aria-label="저장 공간" value={100} color="negative" />
    </div>
  ),
};
