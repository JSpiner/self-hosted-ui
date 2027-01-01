import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { Badge } from './Badge';
import { Card } from './Card';
import { Divider } from './Divider';
import { IconButton } from './IconButton';
import { Skeleton } from './Skeleton';
import { Spinner } from './Spinner';
import { Text } from './Text';
import { TextButton } from './TextButton';

test('Text renders the requested element and maps level, weight and colour to tokens', () => {
  render(
    <Text as="h2" level="t3" weight="bold" color="strong">
      제목
    </Text>,
  );
  const heading = screen.getByRole('heading', { level: 2, name: '제목' });
  expect(heading.style.getPropertyValue('--_size')).toBe('var(--shu-typo-t3-size)');
  expect(heading.style.getPropertyValue('--_weight')).toBe('var(--shu-font-weight-bold)');
  expect(heading.style.getPropertyValue('--_color')).toBe('var(--shu-color-label-strong)');
});

test('Text lineClamp sets the line count', () => {
  render(<Text lineClamp={2}>긴 글</Text>);
  expect(screen.getByText('긴 글').style.getPropertyValue('--_lines')).toBe('2');
});

test('TextButton is a non-submitting button and calls onClick', async () => {
  const onClick = vi.fn();
  render(<TextButton onClick={onClick}>더 보기</TextButton>);
  const button = screen.getByRole('button', { name: '더 보기' });
  expect(button).toHaveAttribute('type', 'button');
  await userEvent.click(button);
  expect(onClick).toHaveBeenCalledTimes(1);
});

test('IconButton is named by aria-label', () => {
  render(
    <IconButton aria-label="닫기">
      <svg aria-hidden="true" />
    </IconButton>,
  );
  expect(screen.getByRole('button', { name: '닫기' })).toBeInTheDocument();
});

test('Badge uses accent tokens when weak, and dark text on solid yellow', () => {
  const { rerender } = render(<Badge color="green">완료</Badge>);
  const badge = screen.getByText('완료');
  expect(badge.style.getPropertyValue('--_bg')).toBe('var(--shu-color-accent-green-background)');
  expect(badge.style.getPropertyValue('--_fg')).toBe('var(--shu-color-accent-green-foreground)');
  rerender(
    <Badge color="yellow" variant="fill">
      완료
    </Badge>,
  );
  expect(badge.style.getPropertyValue('--_bg')).toBe('var(--shu-color-yellow-500)');
  expect(badge.style.getPropertyValue('--_fg')).toBe('var(--shu-color-static-black)');
});

test('Divider is a separator and exposes vertical orientation', () => {
  const { rerender } = render(<Divider />);
  expect(screen.getByRole('separator')).not.toHaveAttribute('aria-orientation');
  rerender(<Divider orientation="vertical" />);
  expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical');
});

test('Skeleton is hidden from assistive technology and takes px numbers', () => {
  const { container } = render(<Skeleton width={120} height="2rem" />);
  const skeleton = container.firstElementChild as HTMLElement;
  expect(skeleton).toHaveAttribute('aria-hidden', 'true');
  expect(skeleton.style.getPropertyValue('--_width')).toBe('120px');
  expect(skeleton.style.getPropertyValue('--_height')).toBe('2rem');
});

test('circle Skeleton is square from a single size', () => {
  const { container } = render(<Skeleton variant="circle" width={40} />);
  const skeleton = container.firstElementChild as HTMLElement;
  expect(skeleton.style.getPropertyValue('--_height')).toBe('40px');
});

test('Spinner announces its label as a status, or stays silent with label={null}', () => {
  const { rerender } = render(<Spinner />);
  expect(screen.getByRole('status')).toHaveTextContent('불러오는 중');
  rerender(<Spinner label={null} />);
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

test('Card renders the requested element and keeps its children', () => {
  render(
    <Card as="section" aria-label="배송">
      내용
    </Card>,
  );
  expect(screen.getByRole('region', { name: '배송' })).toHaveTextContent('내용');
});

test('Badge dot carries its colour in the dot, not in the text', () => {
  render(
    <Badge dot color="orange">
      새 주문
    </Badge>,
  );
  const badge = screen.getByText('새 주문');
  expect(badge.style.getPropertyValue('--_dot')).toBe('var(--shu-color-orange-500)');
  expect(badge.style.getPropertyValue('--_fg')).toBe('');
});
