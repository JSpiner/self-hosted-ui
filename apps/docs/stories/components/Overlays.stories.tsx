import {
  AlertDialog,
  BottomSheet,
  Button,
  ConfirmDialog,
  Menu,
  Modal,
  Popover,
  ToastProvider,
  Tooltip,
  useToast,
} from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Row } from '../helpers';

const meta = { title: 'Components/Overlays', parameters: { layout: 'padded' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const ModalStory: Story = {
  name: 'Modal',
  render: () => (
    <Modal.Root>
      <Modal.Trigger render={<Button />}>모달 열기</Modal.Trigger>
      <Modal.Content
        title="배송지 변경"
        description="주문 후에는 배송지를 바꿀 수 없어요."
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

export const ModalOpen: Story = {
  render: () => (
    <Modal.Root defaultOpen>
      <Modal.Content
        title="배송지 변경"
        description="주문 후에는 배송지를 바꿀 수 없어요."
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

export const BottomSheetStory: Story = {
  name: 'BottomSheet',
  render: () => (
    <BottomSheet.Root>
      <BottomSheet.Trigger render={<Button />}>바텀시트 열기</BottomSheet.Trigger>
      <BottomSheet.Content
        title="정렬 기준"
        description="아래로 끌어서 닫을 수 있어요."
        footer={<BottomSheet.Close render={<Button size="xl" />}>확인</BottomSheet.Close>}
      >
        최신순 · 금액순 · 이름순
      </BottomSheet.Content>
    </BottomSheet.Root>
  ),
};

export const BottomSheetOpen: Story = {
  render: () => (
    <BottomSheet.Root defaultOpen>
      <BottomSheet.Content
        title="정렬 기준"
        description="아래로 끌어서 닫을 수 있어요."
        footer={<BottomSheet.Close render={<Button size="xl" />}>확인</BottomSheet.Close>}
      >
        최신순 · 금액순 · 이름순
      </BottomSheet.Content>
    </BottomSheet.Root>
  ),
};

export const Dialogs: Story = {
  render: function Render() {
    const [open, setOpen] = useState<'alert' | 'confirm' | null>(null);
    return (
      <Row>
        <Button onClick={() => setOpen('alert')}>알림</Button>
        <Button color="danger" onClick={() => setOpen('confirm')}>
          삭제 확인
        </Button>
        <AlertDialog
          open={open === 'alert'}
          onOpenChange={() => setOpen(null)}
          title="송금했어요"
          description="받는 분에게 알림을 보냈어요."
        />
        <ConfirmDialog
          open={open === 'confirm'}
          onOpenChange={() => setOpen(null)}
          title="내역을 삭제할까요?"
          description="삭제한 내역은 되돌릴 수 없어요."
          confirmLabel="삭제"
          tone="danger"
        />
      </Row>
    );
  },
};

export const ConfirmOpen: Story = {
  render: () => (
    <ConfirmDialog
      open
      onOpenChange={() => {}}
      title="내역을 삭제할까요?"
      description="삭제한 내역은 되돌릴 수 없어요."
      confirmLabel="삭제"
      tone="danger"
    />
  ),
};

function ToastButtons() {
  const toast = useToast();
  return (
    <Row>
      <Button variant="weak" onClick={() => toast.show('복사했어요')}>
        기본
      </Button>
      <Button variant="weak" onClick={() => toast.show({ title: '저장했어요', type: 'success' })}>
        성공
      </Button>
      <Button
        variant="weak"
        color="danger"
        onClick={() =>
          toast.show({ title: '저장하지 못했어요', description: '잠시 후 다시 시도해 주세요', type: 'error' })
        }
      >
        오류
      </Button>
    </Row>
  );
}

export const Toasts: Story = {
  render: () => (
    <ToastProvider>
      <ToastButtons />
    </ToastProvider>
  ),
};

export const Anchored: Story = {
  render: () => (
    <Row>
      <Tooltip content="클립보드에 복사">
        <Button variant="weak" color="neutral">
          툴팁
        </Button>
      </Tooltip>
      <Popover.Root>
        <Popover.Trigger render={<Button variant="weak" color="neutral" />}>팝오버</Popover.Trigger>
        <Popover.Content title="수수료 안내">다른 은행으로 보낼 때 건당 500원이 들어요.</Popover.Content>
      </Popover.Root>
      <Menu.Root>
        <Menu.Trigger render={<Button variant="weak" color="neutral" />}>메뉴</Menu.Trigger>
        <Menu.Content>
          <Menu.GroupLabel>내역</Menu.GroupLabel>
          <Menu.Item>수정</Menu.Item>
          <Menu.Item>복제</Menu.Item>
          <Menu.Separator />
          <Menu.Item tone="danger">삭제</Menu.Item>
        </Menu.Content>
      </Menu.Root>
    </Row>
  ),
};

export const MenuOpen: Story = {
  render: () => (
    <Menu.Root defaultOpen>
      <Menu.Trigger render={<Button variant="weak" color="neutral" />}>메뉴</Menu.Trigger>
      <Menu.Content>
        <Menu.Item>수정</Menu.Item>
        <Menu.Item>복제</Menu.Item>
        <Menu.Separator />
        <Menu.Item tone="danger">삭제</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  ),
};
