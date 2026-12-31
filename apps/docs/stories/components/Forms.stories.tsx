import {
  Checkbox,
  Field,
  Radio,
  RadioGroup,
  SegmentedControl,
  Select,
  Slider,
  Switch,
  TextArea,
  TextInput,
} from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Row, Stack } from '../helpers';

const meta = { title: 'Components/Form controls' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Selection: Story = {
  render: () => (
    <Stack>
      <Row>
        <Checkbox defaultChecked>선택됨</Checkbox>
        <Checkbox>선택 안 됨</Checkbox>
        <Checkbox indeterminate>일부 선택</Checkbox>
        <Checkbox disabled defaultChecked>
          비활성
        </Checkbox>
      </Row>
      <RadioGroup aria-label="배송 방법" defaultValue="fast" orientation="horizontal">
        <Radio value="fast">빠른 배송</Radio>
        <Radio value="normal">일반 배송</Radio>
        <Radio value="pickup" disabled>
          방문 수령
        </Radio>
      </RadioGroup>
      <Row>
        <Switch defaultChecked>알림 받기</Switch>
        <Switch size="sm">작게</Switch>
        <Switch disabled>비활성</Switch>
      </Row>
    </Stack>
  ),
};

const banks = [
  { value: 'a', label: '가나은행' },
  { value: 'b', label: '다라은행' },
  { value: 'c', label: '마바은행', disabled: true },
];

export const Fields: Story = {
  render: () => (
    <Stack style={{ maxWidth: 360 }}>
      <Field label="이름" required>
        <TextInput placeholder="홍길동" />
      </Field>
      <Field label="보낼 금액" description="한 번에 100만 원까지 보낼 수 있어요">
        <TextInput inputMode="numeric" defaultValue="50,000" trailing="원" />
      </Field>
      <Field label="이메일" error="이메일 형식이 아니에요">
        <TextInput defaultValue="hello@" />
      </Field>
      <Field label="은행">
        <Select items={banks} placeholder="은행 선택" />
      </Field>
      <Field label="메모">
        <TextArea placeholder="받는 분에게 남길 말" autoGrow />
      </Field>
      <Field label="비활성" disabled>
        <TextInput defaultValue="수정할 수 없어요" />
      </Field>
      <TextInput variant="line" aria-label="금액" placeholder="얼마를 보낼까요?" />
    </Stack>
  ),
};

const periods = [
  { value: 'week', label: '주' },
  { value: 'month', label: '월' },
  { value: 'year', label: '년' },
];

export const Ranges: Story = {
  render: function Render() {
    const [volume, setVolume] = useState(40);
    return (
      <Stack style={{ maxWidth: 360 }}>
        <SegmentedControl aria-label="기간" items={periods} defaultValue="month" fullWidth />
        <SegmentedControl aria-label="기간" items={periods} size="sm" />
        <Slider aria-label="음량" value={volume} onValueChange={setVolume} />
        <span>음량 {volume}</span>
      </Stack>
    );
  },
};
