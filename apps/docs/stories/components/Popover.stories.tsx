import { Button, Popover, Switch } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/Popover',
  component: Popover.Content,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '버튼을 누르면 그 옆에 뜨는 작은 면이에요. 추가 설명이나 몇 가지 설정을 담아요. `Tooltip`과 달리 안에 누를 수 있는 것을 넣을 수 있어요.',
      },
    },
    interfaces: { PopoverContentProps: Popover.Content },
    accessibility: '- 열리면 초점이 안으로 들어가고, Esc나 바깥을 눌러 닫으면 버튼으로 돌아가요.',
  },
} satisfies Meta<typeof Popover.Content>;
export default meta;
type Story = StoryObj;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <Popover.Root>
      <Popover.Trigger render={<Button variant="weak" color="neutral" />}>수수료 안내</Popover.Trigger>
      <Popover.Content>다른 은행으로 보낼 때 건당 500원이 들어요.</Popover.Content>
    </Popover.Root>
  ),
};

export const Title: Story = {
  name: '제목 붙이기',
  render: () => (
    <Popover.Root>
      <Popover.Trigger render={<Button variant="weak" color="neutral" />}>수수료 안내</Popover.Trigger>
      <Popover.Content title="수수료">다른 은행으로 보낼 때 건당 500원이 들어요.</Popover.Content>
    </Popover.Root>
  ),
};

export const Interactive: Story = {
  name: '컨트롤 넣기',
  render: () => (
    <Popover.Root>
      <Popover.Trigger render={<Button variant="weak" color="neutral" />}>보기 설정</Popover.Trigger>
      <Popover.Content title="보기 설정" align="start">
        <div style={{ display: 'grid', gap: 12, marginTop: 8 }}>
          <Switch size="sm" defaultChecked>
            잔액 보기
          </Switch>
          <Switch size="sm">메모 보기</Switch>
        </div>
      </Popover.Content>
    </Popover.Root>
  ),
};
