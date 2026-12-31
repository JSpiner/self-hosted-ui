import { Button, Modal } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/Modal',
  component: Modal.Content,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '화면 가운데에 떠서 한 가지 일에 집중하게 해요. 넓은 화면에서 쓰고, 모바일에서는 `BottomSheet`를 써요.\n\n`Modal.Root`가 열림 상태를 갖고, `Modal.Trigger`와 `Modal.Close`는 `render`로 넘긴 버튼처럼 보여요.',
      },
    },
    interfaces: { ModalContentProps: Modal.Content },
    accessibility:
      '- 열리면 초점이 안으로 들어가 안에서만 돌고, 닫히면 열었던 버튼으로 돌아가요.\n- Esc와 바깥 영역을 눌러 닫을 수 있어요.\n- `title`이 다이얼로그의 이름으로 읽혀요. 그래서 필수예요.',
  },
} satisfies Meta<typeof Modal.Content>;
export default meta;
type Story = StoryObj;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <Modal.Root>
      <Modal.Trigger render={<Button />}>모달 열기</Modal.Trigger>
      <Modal.Content title="배송지 변경">서울특별시 중구 세종대로 110</Modal.Content>
    </Modal.Root>
  ),
};

export const Description: Story = {
  name: '부제목 붙이기',
  render: () => (
    <Modal.Root>
      <Modal.Trigger render={<Button variant="weak" />}>모달 열기</Modal.Trigger>
      <Modal.Content title="배송지 변경" description="주문 후에는 배송지를 바꿀 수 없어요.">
        서울특별시 중구 세종대로 110
      </Modal.Content>
    </Modal.Root>
  ),
};

export const Footer: Story = {
  name: '버튼 붙이기',
  parameters: {
    docs: { description: { story: '`footer`에 `Modal.Close`를 버튼으로 그려 넣어요. 누르면 모달이 닫혀요.' } },
  },
  render: () => (
    <Modal.Root>
      <Modal.Trigger render={<Button variant="weak" />}>모달 열기</Modal.Trigger>
      <Modal.Content
        title="배송지 변경"
        footer={
          <>
            <Modal.Close render={<Button variant="weak" color="neutral" size="md" />}>취소</Modal.Close>
            <Modal.Close render={<Button size="md" />}>저장</Modal.Close>
          </>
        }
      >
        서울특별시 중구 세종대로 110
      </Modal.Content>
    </Modal.Root>
  ),
};

export const Size: Story = {
  name: '크기 조정하기',
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Modal.Root key={size}>
          <Modal.Trigger render={<Button variant="weak" color="neutral" />}>{size}</Modal.Trigger>
          <Modal.Content title={`${size} 크기`} size={size}>
            내용의 양에 맞는 너비를 골라요.
          </Modal.Content>
        </Modal.Root>
      ))}
    </div>
  ),
};
