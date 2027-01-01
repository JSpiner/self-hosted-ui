import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { expect, test, vi } from 'vitest';
import { Checkbox } from './Checkbox';
import { Field, FieldGroup } from './Field';
import { Radio, RadioGroup } from './Radio';
import { Slider } from './Slider';
import { Switch } from './Switch';
import { TextArea } from './TextArea';
import { TextInput } from './TextInput';

test('Checkbox toggles by clicking its label and reports the change', async () => {
  const onChange = vi.fn();
  render(<Checkbox onChange={onChange}>약관 동의</Checkbox>);
  const checkbox = screen.getByRole('checkbox', { name: '약관 동의' });
  expect(checkbox).not.toBeChecked();
  await userEvent.click(screen.getByText('약관 동의'));
  expect(checkbox).toBeChecked();
  expect(onChange).toHaveBeenCalledTimes(1);
});

test('Checkbox toggles with the keyboard', async () => {
  render(<Checkbox>약관 동의</Checkbox>);
  await userEvent.tab();
  expect(screen.getByRole('checkbox')).toHaveFocus();
  await userEvent.keyboard(' ');
  expect(screen.getByRole('checkbox')).toBeChecked();
});

test('Checkbox sets and clears the indeterminate DOM property', () => {
  const { rerender } = render(<Checkbox indeterminate>전체</Checkbox>);
  const checkbox = screen.getByRole<HTMLInputElement>('checkbox');
  expect(checkbox.indeterminate).toBe(true);
  rerender(<Checkbox>전체</Checkbox>);
  expect(checkbox.indeterminate).toBe(false);
});

test('Checkbox forwards its ref to the input', () => {
  const ref = { current: null as HTMLInputElement | null };
  render(<Checkbox ref={ref}>동의</Checkbox>);
  expect(ref.current).toBe(screen.getByRole('checkbox'));
});

test('disabled Checkbox does not toggle', async () => {
  render(<Checkbox disabled>동의</Checkbox>);
  await userEvent.click(screen.getByText('동의'));
  expect(screen.getByRole('checkbox')).not.toBeChecked();
});

test('uncontrolled RadioGroup selects one option at a time', async () => {
  const onValueChange = vi.fn();
  render(
    <RadioGroup aria-label="배송" defaultValue="fast" onValueChange={onValueChange}>
      <Radio value="fast">빠른 배송</Radio>
      <Radio value="normal">일반 배송</Radio>
    </RadioGroup>,
  );
  expect(screen.getByRole('radiogroup', { name: '배송' })).toBeInTheDocument();
  expect(screen.getByRole('radio', { name: '빠른 배송' })).toBeChecked();
  await userEvent.click(screen.getByText('일반 배송'));
  expect(screen.getByRole('radio', { name: '일반 배송' })).toBeChecked();
  expect(screen.getByRole('radio', { name: '빠른 배송' })).not.toBeChecked();
  expect(onValueChange).toHaveBeenCalledWith('normal');
});

test('controlled RadioGroup follows its value prop only', async () => {
  function Example({ locked }: { locked: boolean }) {
    const [value, setValue] = useState('a');
    return (
      <RadioGroup aria-label="선택" value={value} onValueChange={locked ? undefined : setValue}>
        <Radio value="a">A</Radio>
        <Radio value="b">B</Radio>
      </RadioGroup>
    );
  }
  const { rerender } = render(<Example locked />);
  await userEvent.click(screen.getByText('B'));
  expect(screen.getByRole('radio', { name: 'A' })).toBeChecked();
  rerender(<Example locked={false} />);
  await userEvent.click(screen.getByText('B'));
  expect(screen.getByRole('radio', { name: 'B' })).toBeChecked();
});

test('RadioGroup radios share a name and move with arrow keys', async () => {
  render(
    <RadioGroup aria-label="선택" defaultValue="a">
      <Radio value="a">A</Radio>
      <Radio value="b">B</Radio>
    </RadioGroup>,
  );
  const [a, b] = screen.getAllByRole<HTMLInputElement>('radio');
  expect(a?.name).toBeTruthy();
  expect(a?.name).toBe(b?.name);
  await userEvent.tab();
  expect(a).toHaveFocus();
  await userEvent.keyboard('{ArrowDown}');
  expect(b).toBeChecked();
});

test('disabled RadioGroup disables every radio', () => {
  render(
    <RadioGroup aria-label="선택" disabled>
      <Radio value="a">A</Radio>
    </RadioGroup>,
  );
  expect(screen.getByRole('radio')).toBeDisabled();
});

test('Switch has the switch role and toggles', async () => {
  render(<Switch>알림 받기</Switch>);
  const toggle = screen.getByRole('switch', { name: '알림 받기' });
  expect(toggle).not.toBeChecked();
  await userEvent.click(toggle);
  expect(toggle).toBeChecked();
});

test('Field links label and description to the input', () => {
  render(
    <Field label="이메일" description="로그인에 사용합니다" required>
      <TextInput />
    </Field>,
  );
  const input = screen.getByRole('textbox', { name: /이메일/ });
  expect(input).toHaveAccessibleDescription('로그인에 사용합니다');
  expect(input).toBeRequired();
  expect(input).not.toHaveAttribute('aria-invalid');
});

test('Field error marks the input invalid, replaces the description and is announced', () => {
  render(
    <Field label="이메일" description="로그인에 사용합니다" error="이메일 형식이 아닙니다">
      <TextInput />
    </Field>,
  );
  const input = screen.getByRole('textbox');
  expect(input).toHaveAttribute('aria-invalid', 'true');
  expect(input).toHaveAccessibleDescription('이메일 형식이 아닙니다');
  expect(screen.getByRole('alert')).toHaveTextContent('이메일 형식이 아닙니다');
  expect(screen.queryByText('로그인에 사용합니다')).not.toBeInTheDocument();
});

test('Field disabled reaches the control, and the control can override it', () => {
  render(
    <Field label="메모" disabled>
      <TextArea />
    </Field>,
  );
  expect(screen.getByRole('textbox', { name: '메모' })).toBeDisabled();
});

test('TextInput works without a Field and accepts typing', async () => {
  const onChange = vi.fn();
  render(<TextInput aria-label="검색" onChange={onChange} trailing={<span>원</span>} />);
  const input = screen.getByRole('textbox', { name: '검색' });
  await userEvent.type(input, '123');
  expect(input).toHaveValue('123');
  expect(onChange).toHaveBeenCalledTimes(3);
  expect(screen.getByText('원')).toBeInTheDocument();
});

test('TextInput keeps its own aria-describedby alongside the Field message', () => {
  render(
    <>
      <span id="hint">8자 이상</span>
      <Field label="비밀번호" description="영문과 숫자">
        <TextInput type="password" aria-describedby="hint" />
      </Field>
    </>,
  );
  expect(screen.getByLabelText('비밀번호')).toHaveAccessibleDescription('8자 이상 영문과 숫자');
});

test('FieldGroup names a set of controls and links its error', () => {
  render(
    <FieldGroup label="회원 종류" error="하나를 골라 주세요" required>
      <RadioGroup>
        <Radio value="day">평일 낮</Radio>
        <Radio value="free">자유 이용</Radio>
      </RadioGroup>
    </FieldGroup>,
  );
  const group = screen.getByRole('group', { name: /회원 종류/ });
  expect(group).toHaveAccessibleDescription('하나를 골라 주세요');
  expect(screen.getByRole('alert')).toHaveTextContent('하나를 골라 주세요');
});

test('Slider inside a FieldGroup takes its name and description from the group', () => {
  render(
    <FieldGroup label="한 주에 쓸 시간" error="8시간까지 쓸 수 있어요">
      <Slider defaultValue={14} max={40} />
    </FieldGroup>,
  );
  const slider = screen.getByRole('slider', { name: '한 주에 쓸 시간' });
  expect(slider).toHaveAccessibleDescription('8시간까지 쓸 수 있어요');
});

test('RadioGroup passes its touch size to every radio', () => {
  render(
    <RadioGroup aria-label="이용권" size="lg">
      <Radio value="1">1회</Radio>
      <Radio value="10">10회</Radio>
    </RadioGroup>,
  );
  for (const radio of screen.getAllByRole('radio')) {
    expect(radio.closest('label')?.className).toMatch(/touch/);
  }
});

test('TextInput focuses its input when the frame around it is pressed', async () => {
  render(<TextInput aria-label="배송비" trailing={<span>원</span>} />);
  await userEvent.click(screen.getByText('원'));
  expect(screen.getByRole('textbox', { name: '배송비' })).toHaveFocus();
});
