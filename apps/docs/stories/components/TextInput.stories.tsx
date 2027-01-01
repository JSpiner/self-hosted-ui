import { TextInput } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/Text Input',
  component: TextInput,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: '한 줄짜리 글을 입력받아요. 라벨과 오류 문구는 `Field`로 붙여요.' } },
    accessibility:
      '- `Field`로 감싸거나 `aria-label`을 줘요.\n- `type`과 `inputMode`를 내용에 맞게 줘서 알맞은 키보드가 뜨게 해요.\n- `autoComplete`를 주면 브라우저가 자동으로 채워 줄 수 있어요.',
  },
} satisfies Meta<typeof TextInput>;
export default meta;
type Story = StoryObj;

const box = { maxWidth: 360, display: 'grid', gap: 12 } as const;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <div style={box}>
      <TextInput aria-label="이름" placeholder="이름" />
    </div>
  ),
};

export const Variant: Story = {
  name: '형태',
  parameters: {
    docs: {
      description: {
        story:
          '`box`가 기본이에요. `pill`은 양 끝이 둥근 검색창이 필요할 때, `line`은 한 화면에서 질문 하나만 크게 받을 때 써요.',
      },
    },
  },
  render: () => (
    <div style={box}>
      <TextInput aria-label="금액" variant="box" placeholder="box" />
      <TextInput aria-label="찾기" variant="pill" type="search" placeholder="이름이나 주문 번호" />
      <TextInput aria-label="금액" variant="line" placeholder="얼마를 보낼까요?" />
    </div>
  ),
};

export const Size: Story = {
  name: '크기 조정하기',
  render: () => (
    <div style={box}>
      <TextInput aria-label="검색" size="md" placeholder="md" />
      <TextInput aria-label="검색" size="lg" placeholder="lg" />
    </div>
  ),
};

export const Slots: Story = {
  name: '앞뒤에 내용 붙이기',
  render: () => (
    <div style={box}>
      <TextInput aria-label="금액" inputMode="numeric" defaultValue="50,000" trailing="원" />
      <TextInput aria-label="주소" leading="https://" placeholder="example.com" />
    </div>
  ),
};

export const Invalid: Story = {
  name: '오류 상태',
  render: () => (
    <div style={box}>
      <TextInput aria-label="이메일" invalid defaultValue="hello@" />
    </div>
  ),
};

export const Disabled: Story = {
  name: '비활성화하기',
  render: () => (
    <div style={box}>
      <TextInput aria-label="이름" disabled defaultValue="수정할 수 없어요" />
    </div>
  ),
};
