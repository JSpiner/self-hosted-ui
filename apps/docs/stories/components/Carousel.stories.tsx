import { Carousel } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '옆으로 넘겨 보는 카드 묶음이에요. 브라우저의 기본 스크롤을 써서 터치, 트랙패드, 키보드로 모두 넘길 수 있어요. 자동으로 넘어가지 않아요.',
      },
    },
    accessibility:
      '- `aria-label`은 필수예요. 무엇의 묶음인지 알려 줘요.\n- 각 카드가 "2 / 4"처럼 위치와 함께 읽혀요.\n- 화살표 버튼은 마우스 사용자를 위한 것이고, 터치 기기에서는 숨겨져요.',
  },
} satisfies Meta<typeof Carousel>;
export default meta;
type Story = StoryObj;

const cards = ['blue', 'green', 'purple', 'orange'].map((color, i) => (
  <div
    key={color}
    style={{
      display: 'grid',
      placeItems: 'center',
      height: 140,
      borderRadius: 16,
      background: `var(--shu-color-accent-${color}-background)`,
      color: `var(--shu-color-accent-${color}-foreground)`,
      fontWeight: 600,
    }}
  >
    혜택 {i + 1}
  </div>
));

export const Basic: Story = {
  name: '기본',
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <Carousel aria-label="추천 혜택">{cards}</Carousel>
    </div>
  ),
};

export const Peek: Story = {
  name: '다음 카드 살짝 보여 주기',
  parameters: {
    docs: {
      description: {
        story: '`slideWidth`를 100%보다 작게 주면 다음 카드가 살짝 보여서 넘길 수 있다는 것을 알려 줘요.',
      },
    },
  },
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <Carousel aria-label="추천 혜택" slideWidth="80%">
        {cards}
      </Carousel>
    </div>
  ),
};

export const Plain: Story = {
  name: '버튼과 표시 숨기기',
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <Carousel aria-label="추천 혜택" slideWidth="60%" showControls={false} showIndicator={false}>
        {cards}
      </Carousel>
    </div>
  ),
};
