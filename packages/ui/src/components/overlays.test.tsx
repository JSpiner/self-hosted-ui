import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { expect, test, vi } from 'vitest';
import { BottomSheet } from './BottomSheet';
import { Button } from './Button';
import { AlertDialog, ConfirmDialog } from './Dialog';
import { Field } from './Field';
import { Menu } from './Menu';
import { Modal } from './Modal';
import { Popover } from './Popover';
import { Select } from './Select';
import { ToastProvider, useToast } from './Toast';
import { Tooltip } from './Tooltip';

test('Modal opens from its trigger, is named by its title, and closes with Escape', async () => {
  render(
    <Modal.Root>
      <Modal.Trigger render={<Button />}>열기</Modal.Trigger>
      <Modal.Content title="주소 변경" description="새 주소를 입력하세요">
        본문
      </Modal.Content>
    </Modal.Root>,
  );
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: '열기' }));
  const dialog = await screen.findByRole('dialog', { name: '주소 변경' });
  expect(dialog).toHaveAccessibleDescription('새 주소를 입력하세요');
  expect(within(dialog).getByText('본문')).toBeInTheDocument();
  await userEvent.keyboard('{Escape}');
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});

test('Modal close button closes it and reports through onOpenChange', async () => {
  const onOpenChange = vi.fn();
  render(
    <Modal.Root defaultOpen onOpenChange={onOpenChange}>
      <Modal.Content title="제목" footer={<Modal.Close render={<Button />}>완료</Modal.Close>} />
    </Modal.Root>,
  );
  await userEvent.click(await screen.findByRole('button', { name: '닫기' }));
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  expect(onOpenChange.mock.calls[0]?.[0]).toBe(false);
});

test('ConfirmDialog is an alertdialog; confirm and cancel call their handlers and close', async () => {
  const onConfirm = vi.fn();
  const onCancel = vi.fn();
  function Example() {
    const [open, setOpen] = useState(true);
    return (
      <>
        <button type="button" onClick={() => setOpen(true)}>
          다시
        </button>
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          title="삭제할까요?"
          description="되돌릴 수 없어요"
          confirmLabel="삭제"
          tone="danger"
          onConfirm={onConfirm}
          onCancel={onCancel}
        />
      </>
    );
  }
  render(<Example />);
  const dialog = await screen.findByRole('alertdialog', { name: '삭제할까요?' });
  expect(dialog).toHaveAccessibleDescription('되돌릴 수 없어요');
  await userEvent.click(within(dialog).getByRole('button', { name: '취소' }));
  expect(onCancel).toHaveBeenCalledTimes(1);
  await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());

  await userEvent.click(screen.getByRole('button', { name: '다시' }));
  await userEvent.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: '삭제' }));
  expect(onConfirm).toHaveBeenCalledTimes(1);
  await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
});

test('AlertDialog has a single button', async () => {
  render(<AlertDialog open onOpenChange={() => {}} title="저장했어요" />);
  const dialog = await screen.findByRole('alertdialog');
  expect(within(dialog).getAllByRole('button')).toHaveLength(1);
});

test('BottomSheet opens as a named dialog', async () => {
  render(
    <BottomSheet.Root>
      <BottomSheet.Trigger render={<Button />}>열기</BottomSheet.Trigger>
      <BottomSheet.Content title="정렬" footer={<BottomSheet.Close render={<Button />}>확인</BottomSheet.Close>}>
        내용
      </BottomSheet.Content>
    </BottomSheet.Root>,
  );
  await userEvent.click(screen.getByRole('button', { name: '열기' }));
  const sheet = await screen.findByRole('dialog', { name: '정렬' });
  await userEvent.click(within(sheet).getByRole('button', { name: '확인' }));
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});

test('useToast shows a string or an options object', async () => {
  function Example() {
    const toast = useToast();
    return (
      <>
        <button type="button" onClick={() => toast.show('저장했어요')}>
          a
        </button>
        <button
          type="button"
          onClick={() => toast.show({ title: '실패했어요', description: '다시 시도해 주세요', type: 'error' })}
        >
          b
        </button>
      </>
    );
  }
  render(
    <ToastProvider>
      <Example />
    </ToastProvider>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'a' }));
  expect(await screen.findByText('저장했어요')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'b' }));
  expect(await screen.findByText('실패했어요')).toBeInTheDocument();
  expect(screen.getByText('다시 시도해 주세요')).toBeInTheDocument();
});

test('Tooltip appears on keyboard focus', async () => {
  render(
    <Tooltip content="복사" delay={0}>
      <button type="button">아이콘</button>
    </Tooltip>,
  );
  expect(screen.queryByText('복사')).not.toBeInTheDocument();
  await userEvent.tab();
  expect(await screen.findByText('복사')).toBeInTheDocument();
});

test('Popover opens on click with its title and content', async () => {
  render(
    <Popover.Root>
      <Popover.Trigger render={<Button />}>도움말</Popover.Trigger>
      <Popover.Content title="수수료">건당 500원</Popover.Content>
    </Popover.Root>,
  );
  await userEvent.click(screen.getByRole('button', { name: '도움말' }));
  expect(await screen.findByText('건당 500원')).toBeInTheDocument();
  expect(screen.getByRole('dialog', { name: '수수료' })).toBeInTheDocument();
});

test('Menu item click runs its action and closes the menu', async () => {
  const onEdit = vi.fn();
  render(
    <Menu.Root>
      <Menu.Trigger render={<Button />}>더보기</Menu.Trigger>
      <Menu.Content>
        <Menu.Item onClick={onEdit}>수정</Menu.Item>
        <Menu.Separator />
        <Menu.Item tone="danger">삭제</Menu.Item>
      </Menu.Content>
    </Menu.Root>,
  );
  await userEvent.click(screen.getByRole('button', { name: '더보기' }));
  await userEvent.click(await screen.findByRole('menuitem', { name: '수정' }));
  expect(onEdit).toHaveBeenCalledTimes(1);
  await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
});

const banks = [
  { value: 'a', label: '가나은행' },
  { value: 'b', label: '다라은행' },
] as const;

test('Select shows a placeholder, then the chosen label, and reports the value', async () => {
  const onValueChange = vi.fn();
  render(<Select aria-label="은행" items={banks} placeholder="은행 선택" onValueChange={onValueChange} />);
  const trigger = screen.getByRole('combobox', { name: '은행' });
  expect(trigger).toHaveTextContent('은행 선택');
  await userEvent.click(trigger);
  await userEvent.click(await screen.findByRole('option', { name: '다라은행' }));
  expect(onValueChange).toHaveBeenCalledWith('b');
  await waitFor(() => expect(trigger).toHaveTextContent('다라은행'));
});

test('Select takes its label and error state from Field', () => {
  render(
    <Field label="은행" error="은행을 선택해 주세요">
      <Select items={banks} />
    </Field>,
  );
  const trigger = screen.getByRole('combobox', { name: '은행' });
  expect(trigger).toHaveAttribute('aria-invalid', 'true');
  expect(trigger).toHaveAccessibleDescription('은행을 선택해 주세요');
});

test('A toast action runs and closes the toast', async () => {
  const undo = vi.fn();
  function Example() {
    const toast = useToast();
    return (
      <button
        type="button"
        onClick={() => toast.show({ title: '해결로 표시했어요', action: { label: '되돌리기', onClick: undo } })}
      >
        a
      </button>
    );
  }
  render(
    <ToastProvider>
      <Example />
    </ToastProvider>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'a' }));
  await userEvent.click(await screen.findByRole('button', { name: '되돌리기' }));
  expect(undo).toHaveBeenCalledTimes(1);
  await waitFor(() => expect(screen.queryByText('해결로 표시했어요')).not.toBeInTheDocument());
});

test('Menu radio items report the chosen value and mark the current one', async () => {
  const onValueChange = vi.fn();
  render(
    <Menu.Root>
      <Menu.Trigger render={<Button />}>담당자</Menu.Trigger>
      <Menu.Content>
        <Menu.RadioGroup value="a" onValueChange={onValueChange}>
          <Menu.RadioItem value="a">한서윤</Menu.RadioItem>
          <Menu.RadioItem value="b">문지호</Menu.RadioItem>
        </Menu.RadioGroup>
      </Menu.Content>
    </Menu.Root>,
  );
  await userEvent.click(screen.getByRole('button', { name: '담당자' }));
  expect(await screen.findByRole('menuitemradio', { name: '한서윤' })).toHaveAttribute('aria-checked', 'true');
  await userEvent.click(screen.getByRole('menuitemradio', { name: '문지호' }));
  expect(onValueChange.mock.calls[0]?.[0]).toBe('b');
});
