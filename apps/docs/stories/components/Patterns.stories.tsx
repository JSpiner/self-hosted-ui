import {
  Badge,
  BottomCTA,
  Button,
  Divider,
  IconButton,
  ListRow,
  SectionHeader,
  Switch,
  Table,
  Tabs,
  TextButton,
  TopBar,
} from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, BackIcon, Phone } from '../helpers';

const meta = { title: 'Components/Layout and patterns' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Screen: Story = {
  render: () => (
    <Phone>
      <TopBar
        sticky={false}
        title="설정"
        leading={
          <IconButton aria-label="뒤로">
            <BackIcon />
          </IconButton>
        }
      />
      <SectionHeader title="계정" action={<TextButton size="sm">전체 보기</TextButton>} />
      <ListRow leading={<Avatar label="김" />} title="김하나" description="기본 계좌 · 가나은행" onClick={() => {}} />
      <ListRow title="알림" trailing={<Switch aria-label="알림" defaultChecked />} />
      <ListRow title="등급" trailing={<Badge color="green">우수</Badge>} />
      <Divider variant="section" />
      <SectionHeader title="정보" />
      <ListRow title="공지사항" href="#" />
      <ListRow title="버전" trailing="1.0.0" />
      <BottomCTA fixed={false}>
        <Button size="xl" variant="weak" color="neutral">
          취소
        </Button>
        <Button size="xl">저장</Button>
      </BottomCTA>
    </Phone>
  ),
};

export const TabsStory: Story = {
  name: 'Tabs',
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <Tabs.Root defaultValue="all">
        <Tabs.List fullWidth>
          <Tabs.Tab value="all">전체</Tabs.Tab>
          <Tabs.Tab value="in">입금</Tabs.Tab>
          <Tabs.Tab value="out">출금</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="all" style={{ padding: 16 }}>
          전체 내역
        </Tabs.Panel>
        <Tabs.Panel value="in" style={{ padding: 16 }}>
          입금 내역
        </Tabs.Panel>
        <Tabs.Panel value="out" style={{ padding: 16 }}>
          출금 내역
        </Tabs.Panel>
      </Tabs.Root>
    </div>
  ),
};

export const TableStory: Story = {
  name: 'Table',
  render: () => (
    <Table style={{ maxWidth: 520 }}>
      <thead>
        <tr>
          <th>날짜</th>
          <th>내용</th>
          <th data-align="end">금액</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>12.28</td>
          <th scope="row">편의점</th>
          <td data-align="end">-4,500원</td>
        </tr>
        <tr>
          <td>12.27</td>
          <th scope="row">월급</th>
          <td data-align="end">3,200,000원</td>
        </tr>
        <tr>
          <td>12.25</td>
          <th scope="row">택시</th>
          <td data-align="end">-12,300원</td>
        </tr>
      </tbody>
    </Table>
  ),
};
