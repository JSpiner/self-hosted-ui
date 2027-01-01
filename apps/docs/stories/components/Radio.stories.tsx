import { Radio, RadioGroup } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const meta = {
  title: '컴포넌트/Radio',
  component: RadioGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '두 개에서 다섯 개의 선택지 중 하나를 고를 때 써요. 선택지를 모두 보여 줘요. 여섯 개가 넘으면 `Select`를 써요.',
      },
    },
    interfaces: { RadioGroupProps: RadioGroup, RadioProps: Radio },
    accessibility:
      '- 화살표 키로 선택을 옮기고, Tab은 묶음 전체를 한 번에 지나가요.\n- `RadioGroup`에 `aria-label`이나 `aria-labelledby`로 무엇을 고르는지 알려 줘요.',
  },
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <RadioGroup aria-label="배송 방법" defaultValue="fast">
      <Radio value="fast">빠른 배송</Radio>
      <Radio value="normal">일반 배송</Radio>
    </RadioGroup>
  ),
};

export const Controlled: Story = {
  name: '상태를 바깥에서 관리하기',
  render: function Render() {
    const [value, setValue] = useState('normal');
    return (
      <RadioGroup aria-label="배송 방법" value={value} onValueChange={setValue}>
        <Radio value="fast">빠른 배송</Radio>
        <Radio value="normal">일반 배송</Radio>
      </RadioGroup>
    );
  },
};

export const Horizontal: Story = {
  name: '가로로 놓기',
  render: () => (
    <RadioGroup aria-label="배송 방법" defaultValue="fast" orientation="horizontal">
      <Radio value="fast">빠른 배송</Radio>
      <Radio value="normal">일반 배송</Radio>
    </RadioGroup>
  ),
};

export const Disabled: Story = {
  name: '비활성화하기',
  render: () => (
    <RadioGroup aria-label="배송 방법" defaultValue="fast" orientation="horizontal">
      <Radio value="fast">빠른 배송</Radio>
      <Radio value="pickup" disabled>
        방문 수령
      </Radio>
    </RadioGroup>
  ),
};

export const Touch: Story = {
  name: '터치 크기로 쓰기',
  parameters: {
    docs: {
      description: { story: '`RadioGroup`에 `size="lg"`를 주면 안의 라디오가 모두 커지고 한 줄이 44px가 돼요.' },
    },
  },
  render: () => (
    <RadioGroup aria-label="배송 방법" defaultValue="fast" size="lg">
      <Radio value="fast">빠른 배송</Radio>
      <Radio value="normal">일반 배송</Radio>
    </RadioGroup>
  ),
};
