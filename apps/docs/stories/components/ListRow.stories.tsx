import { Badge, ListRow, Switch } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, Phone } from '../helpers';

const meta = {
  title: '컴포넌트/List Row',
  component: ListRow,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '목록의 한 줄이에요. 왼쪽 영역, 글자 영역, 오른쪽 영역으로 이뤄져요. 설정, 메뉴, 검색 결과에 써요.',
      },
    },
    accessibility:
      '- `href`가 있으면 링크로, `onClick`이 있으면 버튼으로 읽혀요. 행 전체를 누를 수 있어 터치 영역이 넉넉해요.\n- 오른쪽에 `Switch` 같은 컨트롤을 넣을 때는 행에 `onClick`을 함께 주지 않아요. 누를 수 있는 것 안에 누를 수 있는 것을 넣게 돼요.',
  },
} satisfies Meta<typeof ListRow>;
export default meta;
type Story = StoryObj;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <Phone>
      <ListRow title="공지사항" />
    </Phone>
  ),
};

export const Description: Story = {
  name: '여러 줄 텍스트 사용하기',
  render: () => (
    <Phone>
      <ListRow title="김하나" description="기본 계좌 · 가나은행" />
    </Phone>
  ),
};

export const Leading: Story = {
  name: '왼쪽 영역',
  render: () => (
    <Phone>
      <ListRow leading={<Avatar label="김" />} title="김하나" description="기본 계좌 · 가나은행" />
    </Phone>
  ),
};

export const Trailing: Story = {
  name: '오른쪽 영역',
  render: () => (
    <Phone>
      <ListRow title="버전" trailing="1.0.0" />
      <ListRow title="등급" trailing={<Badge color="green">우수</Badge>} />
      <ListRow title="알림" trailing={<Switch aria-label="알림" defaultChecked />} />
    </Phone>
  ),
};

export const Interactive: Story = {
  name: '터치 이벤트로 시각적인 반응 제공하기',
  parameters: { docs: { description: { story: '`onClick`이나 `href`를 주면 누를 때 반응하고 화살표가 붙어요.' } } },
  render: () => (
    <Phone>
      <ListRow title="프로필" onClick={() => {}} />
      <ListRow title="공지사항" href="#" />
      <ListRow title="화살표 없이" onClick={() => {}} chevron={false} />
    </Phone>
  ),
};

export const Disabled: Story = {
  name: '비활성화하기',
  render: () => (
    <Phone>
      <ListRow title="준비 중이에요" onClick={() => {}} disabled />
    </Phone>
  ),
};
