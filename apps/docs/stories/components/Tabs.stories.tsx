import { Tabs } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/Tabs',
  component: Tabs.List,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '같은 화면 안에서 내용을 바꿔 보여 줘요. `Tabs.Tab`과 `Tabs.Panel`은 같은 `value`로 짝을 지어요.',
      },
    },
    interfaces: { TabsListProps: Tabs.List },
    accessibility:
      '- 화살표 키로 탭을 옮기고, Tab 키는 선택된 탭에서 내용으로 넘어가요.\n- 선택된 탭과 그 내용이 서로 연결되어 읽혀요.',
  },
} satisfies Meta<typeof Tabs.List>;
export default meta;
type Story = StoryObj;

const panel = { padding: 16 } as const;

const panels = (
  <>
    <Tabs.Panel value="all" style={panel}>
      전체 내역
    </Tabs.Panel>
    <Tabs.Panel value="in" style={panel}>
      입금 내역
    </Tabs.Panel>
    <Tabs.Panel value="out" style={panel}>
      출금 내역
    </Tabs.Panel>
  </>
);

export const Basic: Story = {
  name: '기본',
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <Tabs.Root defaultValue="all">
        <Tabs.List>
          <Tabs.Tab value="all">전체</Tabs.Tab>
          <Tabs.Tab value="in">입금</Tabs.Tab>
          <Tabs.Tab value="out">출금</Tabs.Tab>
        </Tabs.List>
        {panels}
      </Tabs.Root>
    </div>
  ),
};

export const FullWidth: Story = {
  name: '형태',
  parameters: { docs: { description: { story: '`fullWidth`를 주면 탭이 너비를 똑같이 나눠 가져요.' } } },
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <Tabs.Root defaultValue="all">
        <Tabs.List fullWidth>
          <Tabs.Tab value="all">전체</Tabs.Tab>
          <Tabs.Tab value="in">입금</Tabs.Tab>
          <Tabs.Tab value="out">출금</Tabs.Tab>
        </Tabs.List>
        {panels}
      </Tabs.Root>
    </div>
  ),
};

export const Disabled: Story = {
  name: '비활성화하기',
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <Tabs.Root defaultValue="all">
        <Tabs.List>
          <Tabs.Tab value="all">전체</Tabs.Tab>
          <Tabs.Tab value="in">입금</Tabs.Tab>
          <Tabs.Tab value="out" disabled>
            출금
          </Tabs.Tab>
        </Tabs.List>
        {panels}
      </Tabs.Root>
    </div>
  ),
};

export const Chip: Story = {
  name: '목록 거르기',
  parameters: {
    docs: {
      description: {
        story:
          '목록 바로 위에서 그 목록을 거를 때는 `variant="chip"`을 써요. 화면 전체를 바꾸는 탭은 기본 모양을 써요.',
      },
    },
  },
  render: () => (
    <Tabs.Root defaultValue="all">
      <Tabs.List variant="chip">
        <Tabs.Tab value="all">전체</Tabs.Tab>
        <Tabs.Tab value="in">입금</Tabs.Tab>
        <Tabs.Tab value="out">출금</Tabs.Tab>
      </Tabs.List>
      {panels}
    </Tabs.Root>
  ),
};
