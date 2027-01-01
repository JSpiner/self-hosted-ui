import { Checkbox } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Row } from '../helpers';

const meta = {
  title: '컴포넌트/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '여러 항목을 고르거나 약관에 동의할 때 써요. 고르는 즉시 적용되는 설정이라면 `Switch`를 써요.',
      },
    },
    accessibility: `
### 기본 접근성 지원

- 실제 체크박스 요소를 쓰기 때문에 Space로 켜고 끌 수 있고, 폼과 함께 제출돼요.
- 글자를 눌러도 선택돼요.

### 추가로 챙겨야 하는 것

- 글자 없이 쓸 때는 \`aria-label\`을 줘요.`,
  },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj;

export const Basic: Story = { name: '기본', render: () => <Checkbox>약관에 동의해요</Checkbox> };

export const State: Story = {
  name: '상태',
  parameters: {
    docs: {
      description: { story: '`checked`와 `onChange`로 바깥에서 관리하거나, `defaultChecked`로 안에서 관리해요.' },
    },
  },
  render: function Render() {
    const [checked, setChecked] = useState(true);
    return (
      <Row>
        <Checkbox checked={checked} onChange={(event) => setChecked(event.target.checked)}>
          바깥에서 관리
        </Checkbox>
        <Checkbox defaultChecked>안에서 관리</Checkbox>
      </Row>
    );
  },
};

export const Indeterminate: Story = {
  name: '일부만 선택된 상태',
  render: () => <Checkbox indeterminate>전체 선택</Checkbox>,
};

export const Size: Story = {
  name: '크기 조정하기',
  parameters: { docs: { description: { story: '`lg`는 손가락으로 누르는 화면용이에요. 한 줄이 44px가 돼요.' } } },
  render: () => (
    <Row>
      <Checkbox size="sm" defaultChecked>
        작게
      </Checkbox>
      <Checkbox size="md" defaultChecked>
        보통
      </Checkbox>
      <Checkbox size="lg" defaultChecked>
        크게
      </Checkbox>
    </Row>
  ),
};

export const Disabled: Story = {
  name: '비활성화하기',
  render: () => (
    <Row>
      <Checkbox disabled>선택 안 됨</Checkbox>
      <Checkbox disabled defaultChecked>
        선택됨
      </Checkbox>
    </Row>
  ),
};
