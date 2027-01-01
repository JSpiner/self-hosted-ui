import { Switch } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Row } from '../helpers';

const meta = {
  title: '컴포넌트/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '켜고 끄는 즉시 적용되는 설정에 써요. 폼과 함께 제출하는 선택이라면 `Checkbox`를 써요.',
      },
    },
    accessibility:
      '- 스위치로 읽히고 Space로 켜고 끌 수 있어요.\n- 글자 없이 쓸 때(예: 목록 행의 오른쪽)는 `aria-label`을 줘요.',
  },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj;

export const Basic: Story = { name: '기본', render: () => <Switch defaultChecked>알림 받기</Switch> };

export const Size: Story = {
  name: '크기 조정하기',
  render: () => (
    <Row>
      <Switch size="sm" defaultChecked>
        작게
      </Switch>
      <Switch size="md" defaultChecked>
        보통
      </Switch>
      <Switch size="lg" defaultChecked>
        크게
      </Switch>
    </Row>
  ),
};

export const Disabled: Story = {
  name: '비활성화하기',
  render: () => (
    <Row>
      <Switch disabled>꺼짐</Switch>
      <Switch disabled defaultChecked>
        켜짐
      </Switch>
    </Row>
  ),
};
