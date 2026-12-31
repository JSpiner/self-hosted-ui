import { Reveal } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/Reveal',
  component: Reveal,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '스크롤해서 처음 화면에 들어올 때 내용이 떠오르며 나타나요. 소개 화면에만 쓰고, 자주 보는 화면에는 쓰지 않아요.',
      },
    },
    accessibility: '- 움직임 줄이기 설정에서는 처음부터 보여요.',
  },
} satisfies Meta<typeof Reveal>;
export default meta;
type Story = StoryObj;

const card = (label: string, color: string) => (
  <div
    style={{
      display: 'grid',
      placeItems: 'center',
      height: 96,
      borderRadius: 16,
      background: `var(--shu-color-accent-${color}-background)`,
      color: `var(--shu-color-accent-${color}-foreground)`,
      fontWeight: 600,
    }}
  >
    {label}
  </div>
);

export const Basic: Story = {
  name: '기본',
  render: () => <Reveal style={{ maxWidth: 360 }}>{card('나타남', 'blue')}</Reveal>,
};

export const Stagger: Story = {
  name: '차례로 나타나기',
  parameters: { docs: { description: { story: '`delay`를 조금씩 늘려서 형제 요소가 차례로 나타나게 해요.' } } },
  render: () => (
    <div style={{ maxWidth: 360, display: 'grid', gap: 12 }}>
      {['blue', 'teal', 'green'].map((color, i) => (
        <Reveal key={color} delay={i * 80}>
          {card(`${i + 1}번째`, color)}
        </Reveal>
      ))}
    </div>
  ),
};
