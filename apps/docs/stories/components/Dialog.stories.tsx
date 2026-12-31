import { AlertDialog, Button, ConfirmDialog } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const meta = {
  title: '컴포넌트/Dialog',
  component: ConfirmDialog,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '사용자가 반드시 답해야 하는 짧은 질문이나 알림이에요. `AlertDialog`는 확인 버튼 하나, `ConfirmDialog`는 확인과 취소 두 개를 보여 줘요.\n\n막는 정도가 가장 강한 컴포넌트예요. 토스트나 화면 안의 문구로 충분하면 쓰지 않아요.',
      },
    },
    interfaces: { AlertDialogProps: AlertDialog, ConfirmDialogProps: ConfirmDialog },
    accessibility:
      '- 경고 다이얼로그로 읽히고, 바깥을 눌러도 닫히지 않아요. 사용자가 버튼으로 답해야 해요.\n- `ConfirmDialog`는 열릴 때 취소 버튼에 초점이 가요. 실수로 Enter를 눌러도 안전해요.',
  },
} satisfies Meta<typeof ConfirmDialog>;
export default meta;
type Story = StoryObj;

export const Alert: Story = {
  name: 'AlertDialog',
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>알림 열기</Button>
        <AlertDialog open={open} onOpenChange={setOpen} title="송금했어요" description="받는 분에게 알림을 보냈어요." />
      </>
    );
  },
};

export const Confirm: Story = {
  name: 'ConfirmDialog',
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="weak" onClick={() => setOpen(true)}>
          확인 열기
        </Button>
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          title="로그아웃할까요?"
          description="다시 로그인하려면 인증이 필요해요."
          confirmLabel="로그아웃"
        />
      </>
    );
  },
};

export const Danger: Story = {
  name: '되돌릴 수 없는 행동',
  parameters: {
    docs: {
      description: { story: '`tone="danger"`로 확인 버튼을 빨갛게 하고, 버튼에는 "확인" 대신 실제 행동을 써요.' },
    },
  },
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button color="danger" variant="weak" onClick={() => setOpen(true)}>
          삭제
        </Button>
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          title="내역을 삭제할까요?"
          description="삭제한 내역은 되돌릴 수 없어요."
          confirmLabel="삭제"
          tone="danger"
        />
      </>
    );
  },
};
