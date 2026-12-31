import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { springPosition, springPresets, springs } from '../tokens';
import { AnimatedNumber } from './AnimatedNumber';
import { BottomCTA } from './BottomCTA';
import { Button } from './Button';
import { Carousel } from './Carousel';
import { Collapse } from './Collapse';
import { ListRow } from './ListRow';
import { ProgressBar } from './ProgressBar';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { SegmentedControl } from './SegmentedControl';
import { Slider } from './Slider';
import { Table } from './Table';
import { Tabs } from './Tabs';
import { TopBar } from './TopBar';

test('Tabs shows the panel of the selected tab', async () => {
  render(
    <Tabs.Root defaultValue="a">
      <Tabs.List>
        <Tabs.Tab value="a">전체</Tabs.Tab>
        <Tabs.Tab value="b">입금</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="a">전체 내역</Tabs.Panel>
      <Tabs.Panel value="b">입금 내역</Tabs.Panel>
    </Tabs.Root>,
  );
  expect(screen.getByRole('tab', { name: '전체' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tabpanel')).toHaveTextContent('전체 내역');
  await userEvent.click(screen.getByRole('tab', { name: '입금' }));
  expect(screen.getByRole('tabpanel')).toHaveTextContent('입금 내역');
});

const periods = [
  { value: 'week', label: '주' },
  { value: 'month', label: '월' },
  { value: 'year', label: '년' },
] as const;

test('SegmentedControl starts on the first item and reports changes', async () => {
  const onValueChange = vi.fn();
  render(<SegmentedControl aria-label="기간" items={periods} onValueChange={onValueChange} />);
  expect(screen.getByRole('radiogroup', { name: '기간' })).toBeInTheDocument();
  expect(screen.getByRole('radio', { name: '주' })).toBeChecked();
  await userEvent.click(screen.getByText('월'));
  expect(screen.getByRole('radio', { name: '월' })).toBeChecked();
  expect(onValueChange).toHaveBeenCalledWith('month');
});

test('controlled SegmentedControl follows its value', () => {
  render(<SegmentedControl aria-label="기간" items={periods} value="year" />);
  expect(screen.getByRole('radio', { name: '년' })).toBeChecked();
});

test('Slider is named, exposes its range, and steps with arrow keys', async () => {
  const onValueChange = vi.fn();
  render(<Slider aria-label="음량" defaultValue={40} step={10} onValueChange={onValueChange} />);
  const slider = screen.getByRole('slider', { name: '음량' });
  expect(slider).toHaveAttribute('aria-valuenow', '40');
  slider.focus();
  await userEvent.keyboard('{ArrowRight}');
  expect(onValueChange).toHaveBeenLastCalledWith(50);
  expect(slider).toHaveAttribute('aria-valuenow', '50');
});

test('ProgressBar exposes its value, and no value when indeterminate', () => {
  const { rerender } = render(<ProgressBar aria-label="업로드" value={30} />);
  const bar = screen.getByRole('progressbar', { name: '업로드' });
  expect(bar).toHaveAttribute('aria-valuenow', '30');
  rerender(<ProgressBar aria-label="업로드" value={null} />);
  expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow');
});

test('ListRow is a link with href, a button with onClick, and plain otherwise', async () => {
  const onClick = vi.fn();
  const { rerender } = render(<ListRow title="공지사항" href="/notice" />);
  expect(screen.getByRole('link', { name: '공지사항' })).toHaveAttribute('href', '/notice');
  rerender(<ListRow title="로그아웃" onClick={onClick} />);
  await userEvent.click(screen.getByRole('button', { name: '로그아웃' }));
  expect(onClick).toHaveBeenCalledTimes(1);
  rerender(<ListRow title="버전" trailing="1.0.0" />);
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
  expect(screen.getByText('1.0.0')).toBeInTheDocument();
});

test('SectionHeader and TopBar render headings at the right level', () => {
  render(
    <>
      <TopBar title="설정" />
      <SectionHeader title="알림" as="h3" action={<button type="button">전체 보기</button>} />
    </>,
  );
  expect(screen.getByRole('heading', { level: 1, name: '설정' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: '알림' })).toBeInTheDocument();
});

test('BottomCTA adds a spacer only when fixed', () => {
  const { container, rerender } = render(
    <BottomCTA>
      <Button>다음</Button>
    </BottomCTA>,
  );
  expect(container.children).toHaveLength(2);
  rerender(
    <BottomCTA fixed={false}>
      <Button>다음</Button>
    </BottomCTA>,
  );
  expect(container.children).toHaveLength(1);
});

test('Table renders a native table', () => {
  render(
    <Table>
      <thead>
        <tr>
          <th>이름</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>홍길동</td>
        </tr>
      </tbody>
    </Table>,
  );
  expect(screen.getByRole('columnheader', { name: '이름' })).toBeInTheDocument();
  expect(screen.getByRole('cell', { name: '홍길동' })).toBeInTheDocument();
});

test('closed Collapse content is inert', () => {
  const { rerender } = render(
    <Collapse open={false}>
      <button type="button">안쪽</button>
    </Collapse>,
  );
  const inner = screen.getByText('안쪽').parentElement as HTMLElement;
  expect(inner).toHaveAttribute('inert');
  rerender(
    <Collapse open>
      <button type="button">안쪽</button>
    </Collapse>,
  );
  expect(inner).not.toHaveAttribute('inert');
});

test('Reveal shows its content when the browser cannot observe visibility', () => {
  render(<Reveal>내용</Reveal>);
  expect(screen.getByText('내용')).not.toHaveAttribute('data-hidden');
});

test('AnimatedNumber exposes the formatted number as text', () => {
  const { rerender } = render(<AnimatedNumber value={12345} />);
  expect(screen.getByText('12,345')).toBeInTheDocument();
  rerender(<AnimatedNumber value={1500} format={{ style: 'unit', unit: 'percent' }} />);
  expect(screen.getByText('1,500%')).toBeInTheDocument();
});

test('Carousel labels each slide with its position', () => {
  render(
    <Carousel aria-label="추천">
      <div>하나</div>
      <div>둘</div>
      <div>셋</div>
    </Carousel>,
  );
  expect(screen.getByRole('region', { name: '추천' })).toBeInTheDocument();
  expect(screen.getAllByRole('listitem')).toHaveLength(3);
  expect(screen.getByRole('listitem', { name: '2 / 3' })).toHaveTextContent('둘');
});

test('springs settle on 1; only bouncy ones overshoot', () => {
  const peak = (name: keyof typeof springPresets) =>
    Math.max(...Array.from({ length: 200 }, (_, i) => springPosition(springPresets[name], i / 100)));
  expect(peak('smooth')).toBeLessThanOrEqual(1);
  expect(peak('bouncy')).toBeGreaterThan(1.02);
  for (const name of ['smooth', 'snappy', 'bouncy'] as const) {
    expect(springPosition(springPresets[name], 3)).toBeCloseTo(1, 3);
    expect(springs[name].easing).toMatch(/^linear\(0, .*, 1\)$/);
  }
});
