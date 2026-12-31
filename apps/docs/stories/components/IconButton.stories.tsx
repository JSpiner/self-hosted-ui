import { IconButton } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeartIcon, Row } from '../helpers';

const meta = {
  title: '컴포넌트/Icon Button',
  component: IconButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '아이콘만 보여 주는 버튼이에요. 닫기, 뒤로, 더보기처럼 아이콘만으로 뜻이 통하는 행동에 써요.',
      },
    },
    accessibility: `
### 필수로 제공해야 하는 aria-label

아이콘에는 글자가 없어서 스크린 리더가 읽을 이름이 없어요. \`aria-label\`은 타입에서 필수예요.

\`\`\`tsx
<IconButton aria-label="닫기"><CloseIcon /></IconButton>
\`\`\`

- 손가락으로 주로 쓰는 화면에서는 \`lg\`(48px)를 써서 터치 영역을 확보해요.
- 뜻이 분명하지 않은 아이콘에는 \`Tooltip\`을 함께 써요.`,
  },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <IconButton aria-label="좋아요">
      <HeartIcon />
    </IconButton>
  ),
};

export const Size: Story = {
  name: '크기 조정하기',
  render: () => (
    <Row>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <IconButton key={size} aria-label="좋아요" size={size} variant="fill">
          <HeartIcon />
        </IconButton>
      ))}
    </Row>
  ),
};

export const Variant: Story = {
  name: '형태',
  render: () => (
    <Row>
      {(['clear', 'fill', 'border'] as const).map((variant) => (
        <IconButton key={variant} aria-label="좋아요" variant={variant}>
          <HeartIcon />
        </IconButton>
      ))}
    </Row>
  ),
};

export const Disabled: Story = {
  name: '비활성화',
  render: () => (
    <IconButton aria-label="좋아요" variant="fill" disabled>
      <HeartIcon />
    </IconButton>
  ),
};
