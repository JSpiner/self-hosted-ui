import { Text } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/Text',
  component: Text,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '글자를 타이포그래피 토큰에 맞춰 보여 줘요. `as`는 문서 구조를, `level`은 모양을 정해요.',
      },
    },
    accessibility:
      '- 제목은 `as="h2"`처럼 제목 요소로 써요. 모양이 작아야 하면 `level`만 바꾸고, 제목 단계는 건너뛰지 않아요.\n- `truncate`나 `lineClamp`로 잘린 글은 다른 곳에서 전체를 볼 수 있어야 해요.',
  },
} satisfies Meta<typeof Text>;
export default meta;
type Story = StoryObj;

const stack = { display: 'grid', gap: 8 } as const;

export const Basic: Story = { name: '기본', render: () => <Text>모바일 본문은 t5, 데스크톱 본문은 t6을 써요.</Text> };

export const Level: Story = {
  name: '크기 조정하기',
  render: () => (
    <div style={stack}>
      {(['t1', 't2', 't3', 't4', 't5', 't6', 't7'] as const).map((level) => (
        <Text key={level} as="p" level={level}>
          {level} · 이번 달 쓴 돈
        </Text>
      ))}
    </div>
  ),
};

export const Weight: Story = {
  name: '굵기',
  render: () => (
    <div style={stack}>
      {(['regular', 'medium', 'semibold', 'bold'] as const).map((weight) => (
        <Text key={weight} as="p" weight={weight}>
          {weight} · 이번 달 쓴 돈
        </Text>
      ))}
    </div>
  ),
};

export const Color: Story = {
  name: '색상',
  render: () => (
    <div style={stack}>
      {(
        [
          'strong',
          'normal',
          'neutral',
          'alternative',
          'assistive',
          'disable',
          'primary',
          'positive',
          'cautionary',
          'negative',
        ] as const
      ).map((color) => (
        <Text key={color} as="p" color={color}>
          {color}
        </Text>
      ))}
    </div>
  ),
};

export const Truncate: Story = {
  name: '말줄임',
  render: () => (
    <div style={{ ...stack, maxWidth: 260 }}>
      <Text as="p" truncate>
        한 줄까지만 보여 주고 나머지는 말줄임표로 잘라요.
      </Text>
      <Text as="p" lineClamp={2}>
        두 줄까지만 보여 주고 나머지는 말줄임표로 잘라요. 목록의 설명처럼 길이를 알 수 없는 글에 써요.
      </Text>
    </div>
  ),
};
