import { Button } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeartIcon, Row } from '../helpers';

const meta = {
  title: '컴포넌트/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: '확인' },
  parameters: {
    docs: {
      description: {
        component:
          '사용자가 어떤 행동을 실행할 때 써요. 화면에서 가장 중요한 행동 하나에 `fill`을 쓰고, 나머지는 `outline`이나 `weak`로 낮춰요. 기본 크기 `md`는 데스크톱용이고, 모바일 화면에서는 `lg`와 `xl`을 써요.',
      },
    },
    accessibility: `
- 키보드의 Enter와 Space로 누를 수 있고, 키보드로 이동하면 초점 테두리가 보여요.
- \`loading\` 중에는 \`aria-busy\`로 진행 중임을 알리고, 초점은 그대로 유지해요.

### 추가로 챙겨야 하는 것

- 버튼의 글자는 그 버튼이 하는 일을 써요. "확인"보다 "삭제", "보내기"가 나아요.
- 아이콘만 보여 줄 때는 \`IconButton\`을 쓰고 \`aria-label\`을 줘요.
- 처리 중에는 \`disabled\`가 아니라 \`loading\`을 써요.`,
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj;

export const Basic: Story = { name: '기본' };

export const Size: Story = {
  name: '크기 조정하기',
  parameters: { docs: { description: { story: '`size`로 크기를 바꿔요. 화면 아래의 주요 버튼에는 `xl`을 써요.' } } },
  render: () => (
    <Row>
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Button key={size} size={size}>
          {size}
        </Button>
      ))}
    </Row>
  ),
};

export const Style: Story = {
  name: '스타일',
  parameters: {
    docs: {
      description: {
        story:
          '`fill`은 채워진 버튼으로 가장 눈에 띄어요. `outline`은 테두리만 있는 버튼으로 `fill` 옆의 두 번째 행동에 쓰고, `weak`는 옅은 바탕으로 도구 모음처럼 여러 개가 나란히 놓일 때 써요.',
      },
    },
  },
  render: () => (
    <Row>
      <Button variant="fill">fill</Button>
      <Button variant="outline">outline</Button>
      <Button variant="weak">weak</Button>
    </Row>
  ),
};

export const Color: Story = {
  name: '색상',
  parameters: { docs: { description: { story: '`danger`는 삭제처럼 되돌릴 수 없는 행동에만 써요.' } } },
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {(['fill', 'weak'] as const).map((variant) => (
        <Row key={variant}>
          {(['primary', 'neutral', 'danger'] as const).map((color) => (
            <Button key={color} variant={variant} color={color}>
              {color}
            </Button>
          ))}
        </Row>
      ))}
    </div>
  ),
};

export const Display: Story = {
  name: '형태',
  parameters: { docs: { description: { story: '`fullWidth`를 주면 부모의 너비를 가득 채워요.' } } },
  render: () => (
    <div style={{ maxWidth: 360 }}>
      <Button fullWidth size="xl">
        다음
      </Button>
    </div>
  ),
};

export const WithIcon: Story = {
  name: '아이콘 붙이기',
  render: () => (
    <Row>
      <Button leading={<HeartIcon />}>좋아요</Button>
      <Button variant="weak" trailing={<HeartIcon />}>
        좋아요
      </Button>
    </Row>
  ),
};

export const Loading: Story = {
  name: '로딩',
  parameters: { docs: { description: { story: '로딩 중에는 눌러도 반응하지 않고, 버튼의 너비는 변하지 않아요.' } } },
  render: () => (
    <Row>
      <Button loading>저장</Button>
      <Button loading variant="weak">
        저장
      </Button>
    </Row>
  ),
};

export const Disabled: Story = {
  name: '비활성화',
  render: () => (
    <Row>
      <Button disabled>저장</Button>
      <Button disabled variant="weak">
        저장
      </Button>
    </Row>
  ),
};
