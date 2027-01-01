import {
  Checkbox,
  Field,
  FieldGroup,
  Radio,
  RadioGroup,
  Select,
  Slider,
  Switch,
  TextArea,
  TextInput,
} from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/Field',
  component: Field,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '입력 컨트롤에 라벨, 도움말, 오류 문구를 붙여요. 안에 넣은 `TextInput`, `TextArea`, `Select`와 자동으로 연결돼요. 라디오, 체크박스 묶음, 스위치, 슬라이더에는 `FieldGroup`을 써요.',
      },
    },
    accessibility:
      '- 라벨과 도움말, 오류 문구가 입력창과 연결되어 스크린 리더가 함께 읽어요.\n- 오류 문구는 나타날 때 바로 읽혀요.\n- 플레이스홀더는 라벨을 대신하지 못해요. 항상 `label`을 줘요.',
  },
} satisfies Meta<typeof Field>;
export default meta;
type Story = StoryObj;

const box = { maxWidth: 360, display: 'grid', gap: 16 } as const;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <div style={box}>
      <Field label="이름">
        <TextInput placeholder="홍길동" />
      </Field>
    </div>
  ),
};

export const Description: Story = {
  name: '도움말 붙이기',
  render: () => (
    <div style={box}>
      <Field label="보낼 금액" description="한 번에 100만 원까지 보낼 수 있어요">
        <TextInput inputMode="numeric" trailing="원" />
      </Field>
    </div>
  ),
};

export const ErrorMessage: Story = {
  name: '오류 보여 주기',
  parameters: {
    docs: { description: { story: '`error`가 있으면 컨트롤이 오류 상태가 되고 도움말 자리에 오류 문구가 보여요.' } },
  },
  render: () => (
    <div style={box}>
      <Field label="이메일" description="로그인에 써요" error="이메일 형식이 아니에요">
        <TextInput defaultValue="hello@" />
      </Field>
    </div>
  ),
};

export const Required: Story = {
  name: '필수 표시하기',
  render: () => (
    <div style={box}>
      <Field label="이름" required>
        <TextInput />
      </Field>
    </div>
  ),
};

export const Controls: Story = {
  name: '여러 컨트롤과 쓰기',
  render: () => (
    <div style={box}>
      <Field label="은행">
        <Select
          items={[
            { value: 'a', label: '가나은행' },
            { value: 'b', label: '다라은행' },
          ]}
          placeholder="은행 선택"
        />
      </Field>
      <Field label="메모">
        <TextArea placeholder="받는 분에게 남길 말" />
      </Field>
      <Field label="비활성" disabled>
        <TextInput defaultValue="수정할 수 없어요" />
      </Field>
    </div>
  ),
};

export const Group: Story = {
  name: '묶음에 라벨 붙이기',
  parameters: {
    docs: {
      description: {
        story:
          '글 상자 하나가 아닌 컨트롤에는 `FieldGroup`을 써요. 묶음 전체에 이름이 붙고, 도움말과 오류 문구가 같은 자리에 나와요. 안에 넣은 `Slider`는 따로 이름을 주지 않아도 돼요.',
      },
    },
  },
  render: () => (
    <div style={{ ...box, gap: 24 }}>
      <FieldGroup label="회원 종류" required error="하나를 골라 주세요">
        <RadioGroup>
          <Radio value="day">평일 낮</Radio>
          <Radio value="free">자유 이용</Radio>
        </RadioGroup>
      </FieldGroup>
      <FieldGroup label="쓰려는 장비" description="여러 개를 고를 수 있어요">
        <Checkbox>테이블쏘</Checkbox>
        <Checkbox>밴드쏘</Checkbox>
      </FieldGroup>
      <FieldGroup label="한 주에 쓸 시간" description="나중에 바꿀 수 있어요">
        <Slider defaultValue={8} max={40} />
      </FieldGroup>
      <FieldGroup label="개인 사물함" description="월 15,000원이 더해져요">
        <Switch>사물함 쓰기</Switch>
      </FieldGroup>
    </div>
  ),
};
