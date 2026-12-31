import { SectionHeader, TextButton } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Phone } from '../helpers';

const meta = {
  title: '컴포넌트/Section Header',
  component: SectionHeader,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: '화면 안 한 섹션의 제목이에요. 목록이나 카드 묶음 위에 둬요.' } },
    accessibility: '- 제목 요소(h2)로 읽혀요. 문서 구조에 맞게 `as`로 단계를 바꿔요. 모양은 달라지지 않아요.',
  },
} satisfies Meta<typeof SectionHeader>;
export default meta;
type Story = StoryObj;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <Phone>
      <SectionHeader title="계정" />
    </Phone>
  ),
};

export const Description: Story = {
  name: '설명 붙이기',
  render: () => (
    <Phone>
      <SectionHeader title="자주 보내는 계좌" description="최근 3개월 기준이에요" />
    </Phone>
  ),
};

export const Action: Story = {
  name: '오른쪽에 버튼 붙이기',
  render: () => (
    <Phone>
      <SectionHeader title="최근 내역" action={<TextButton size="sm">전체 보기</TextButton>} />
    </Phone>
  ),
};
