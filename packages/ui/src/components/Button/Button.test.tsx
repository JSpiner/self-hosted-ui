import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { Button } from './Button';

test('renders a button that does not submit forms by default', () => {
  render(<Button>확인</Button>);
  const button = screen.getByRole('button', { name: '확인' });
  expect(button).toHaveAttribute('type', 'button');
});

test('calls onClick', async () => {
  const onClick = vi.fn();
  render(<Button onClick={onClick}>확인</Button>);
  await userEvent.click(screen.getByRole('button'));
  expect(onClick).toHaveBeenCalledTimes(1);
});

test('disabled blocks clicks', async () => {
  const onClick = vi.fn();
  render(
    <Button disabled onClick={onClick}>
      확인
    </Button>,
  );
  await userEvent.click(screen.getByRole('button'));
  expect(onClick).not.toHaveBeenCalled();
});

test('loading blocks clicks but keeps the button focusable and named', async () => {
  const onClick = vi.fn();
  render(
    <Button loading onClick={onClick}>
      저장
    </Button>,
  );
  const button = screen.getByRole('button', { name: '저장' });
  await userEvent.click(button);
  expect(onClick).not.toHaveBeenCalled();
  expect(button).toHaveAttribute('aria-busy', 'true');
  expect(button).not.toBeDisabled();
  button.focus();
  expect(button).toHaveFocus();
});

test('loading does not submit a form', async () => {
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <Button type="submit" loading>
        저장
      </Button>
    </form>,
  );
  await userEvent.click(screen.getByRole('button'));
  expect(onSubmit).not.toHaveBeenCalled();
});
