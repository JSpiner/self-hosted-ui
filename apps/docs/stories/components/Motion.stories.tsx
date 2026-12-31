import { AnimatedNumber, Button, Carousel, Collapse, Reveal, Text } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Row, Stack } from '../helpers';

const meta = { title: 'Components/Motion' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const AnimatedNumberStory: Story = {
  name: 'AnimatedNumber',
  render: function Render() {
    const [value, setValue] = useState(128400);
    return (
      <Stack>
        <Text as="p" level="t1" weight="bold" color="strong">
          <AnimatedNumber value={value} />원
        </Text>
        <Row>
          <Button variant="weak" size="md" onClick={() => setValue((v) => v + 12345)}>
            + 12,345
          </Button>
          <Button variant="weak" color="neutral" size="md" onClick={() => setValue((v) => Math.max(0, v - 98765))}>
            − 98,765
          </Button>
        </Row>
      </Stack>
    );
  },
};

export const CollapseStory: Story = {
  name: 'Collapse',
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <Stack style={{ maxWidth: 360 }}>
        <Button variant="weak" color="neutral" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? '접기' : '자세히 보기'}
        </Button>
        <Collapse open={open}>
          <Text as="p" color="alternative">
            내용의 높이를 재지 않고도 자연스러운 높이까지 펼쳐집니다. 닫힌 동안에는 키보드와 스크린 리더가 안쪽 내용에
            닿지 않습니다.
          </Text>
        </Collapse>
      </Stack>
    );
  },
};

const card = (label: string, color: string) => (
  <div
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
    {label}
  </div>
);

export const CarouselStory: Story = {
  name: 'Carousel',
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <Carousel aria-label="추천 혜택" slideWidth="80%">
        {card('혜택 1', 'blue')}
        {card('혜택 2', 'green')}
        {card('혜택 3', 'purple')}
        {card('혜택 4', 'orange')}
      </Carousel>
    </div>
  ),
};

export const RevealStory: Story = {
  name: 'Reveal',
  render: () => (
    <Stack style={{ maxWidth: 360 }}>
      {['blue', 'teal', 'green'].map((color, i) => (
        <Reveal key={color} delay={i * 80}>
          {card(`${i + 1}번째로 나타남`, color)}
        </Reveal>
      ))}
    </Stack>
  ),
};
