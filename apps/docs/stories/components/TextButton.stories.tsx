import { TextButton } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Row } from '../helpers';

const meta = {
  title: '컴포넌트/Text Button',
  component: TextButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '글자처럼 보이는 가벼운 버튼이에요. "더 보기", "취소"처럼 덜 중요한 행동이나 글 사이의 행동에 써요.',
      },
    },
    accessibility:
      '- 버튼으로 읽히고 키보드로 누를 수 있어요.\n- 다른 페이지로 이동하는 것이라면 버튼이 아니라 링크(`a`)를 써요.',
  },
} satisfies Meta<typeof TextButton>;
export default meta;
type Story = StoryObj;

export const Basic: Story = { name: '기본', render: () => <TextButton>더 보기</TextButton> };

export const Size: Story = {
  name: '크기 조정하기',
  render: () => (
    <Row>
      <TextButton size="sm">작게</TextButton>
      <TextButton size="md">보통</TextButton>
      <TextButton size="lg">크게</TextButton>
    </Row>
  ),
};

export const Color: Story = {
  name: '색상',
  render: () => (
    <Row>
      <TextButton color="primary">더 보기</TextButton>
      <TextButton color="neutral">취소</TextButton>
      <TextButton color="danger">삭제</TextButton>
    </Row>
  ),
};

export const Underline: Story = { name: '밑줄', render: () => <TextButton underline>약관 보기</TextButton> };

export const Disabled: Story = { name: '비활성화', render: () => <TextButton disabled>더 보기</TextButton> };
