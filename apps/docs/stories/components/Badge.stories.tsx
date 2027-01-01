import { Badge } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Row } from '../helpers';

const colors = ['blue', 'teal', 'green', 'red', 'orange', 'yellow', 'purple', 'grey'] as const;

const meta = {
  title: '컴포넌트/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: '항목의 상태나 분류를 짧게 보여 줘요. 누를 수 없어요.' } },
    accessibility: '- 색만으로 뜻을 전하지 않아요. "완료", "실패"처럼 글자가 뜻을 담아야 해요.',
  },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj;

export const Basic: Story = { name: '기본', render: () => <Badge>진행 중</Badge> };

export const Size: Story = {
  name: '크기 조정하기',
  render: () => (
    <Row>
      <Badge size="sm">작게</Badge>
      <Badge size="md">보통</Badge>
      <Badge size="lg">크게</Badge>
    </Row>
  ),
};

export const Variant: Story = {
  name: '스타일',
  parameters: {
    docs: { description: { story: '`weak`가 기본이에요. `fill`은 눈에 많이 띄므로 꼭 알려야 하는 상태에만 써요.' } },
  },
  render: () => (
    <Row>
      <Badge variant="weak">weak</Badge>
      <Badge variant="fill">fill</Badge>
    </Row>
  ),
};

export const Color: Story = {
  name: '색상',
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {(['weak', 'fill'] as const).map((variant) => (
        <Row key={variant}>
          {colors.map((color) => (
            <Badge key={color} color={color} variant={variant}>
              {color}
            </Badge>
          ))}
        </Row>
      ))}
    </div>
  ),
};

export const Dot: Story = {
  name: '점으로 보여 주기',
  parameters: {
    docs: {
      description: {
        story:
          '표의 한 열이 전부 상태일 때는 `dot`을 써요. 바탕은 회색이고 색은 점에만 있어서 여러 개가 모여도 조용해요.',
      },
    },
  },
  render: () => (
    <Row>
      <Badge dot color="orange">
        새 주문
      </Badge>
      <Badge dot color="blue">
        준비 중
      </Badge>
      <Badge dot color="teal">
        배송 중
      </Badge>
      <Badge dot color="grey">
        배송 완료
      </Badge>
    </Row>
  ),
};
