import { Button, Menu } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const meta = {
  title: '컴포넌트/Menu',
  component: Menu.Content,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: '버튼 하나 뒤에 여러 행동을 모아 둬요. 폼에서 값을 고르는 것이라면 `Select`를 써요.' },
    },
    interfaces: { MenuContentProps: Menu.Content, MenuItemProps: Menu.Item },
    accessibility:
      '- 화살표 키로 이동하고 Enter로 실행해요. 글자를 치면 그 글자로 시작하는 항목으로 가요.\n- Esc로 닫으면 초점이 버튼으로 돌아가요.',
  },
} satisfies Meta<typeof Menu.Content>;
export default meta;
type Story = StoryObj;

export const Basic: Story = {
  name: '기본',
  render: () => (
    <Menu.Root>
      <Menu.Trigger render={<Button variant="weak" color="neutral" />}>더보기</Menu.Trigger>
      <Menu.Content>
        <Menu.Item>수정</Menu.Item>
        <Menu.Item>복제</Menu.Item>
        <Menu.Item disabled>보관</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  ),
};

export const Danger: Story = {
  name: '위험한 행동 구분하기',
  parameters: { docs: { description: { story: '삭제 같은 행동은 구분선으로 떼어 놓고 `tone="danger"`를 줘요.' } } },
  render: () => (
    <Menu.Root>
      <Menu.Trigger render={<Button variant="weak" color="neutral" />}>더보기</Menu.Trigger>
      <Menu.Content>
        <Menu.Item>수정</Menu.Item>
        <Menu.Separator />
        <Menu.Item tone="danger">삭제</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  ),
};

export const Group: Story = {
  name: '묶음 나누기',
  render: () => (
    <Menu.Root>
      <Menu.Trigger render={<Button variant="weak" color="neutral" />}>더보기</Menu.Trigger>
      <Menu.Content>
        <Menu.Group>
          <Menu.GroupLabel>내역</Menu.GroupLabel>
          <Menu.Item>수정</Menu.Item>
          <Menu.Item>복제</Menu.Item>
        </Menu.Group>
        <Menu.Separator />
        <Menu.Group>
          <Menu.GroupLabel>내보내기</Menu.GroupLabel>
          <Menu.Item>CSV로 저장</Menu.Item>
        </Menu.Group>
      </Menu.Content>
    </Menu.Root>
  ),
};

export const Choice: Story = {
  name: '하나 고르기',
  parameters: {
    docs: {
      description: {
        story:
          '담당자나 정렬 기준처럼 여럿 중 하나를 고를 때는 `Menu.RadioGroup`과 `Menu.RadioItem`을 써요. 지금 값에 체크가 보여요.',
      },
    },
  },
  render: () => {
    const [value, setValue] = useState('seoyun');
    return (
      <Menu.Root>
        <Menu.Trigger render={<Button variant="outline" />}>담당자</Menu.Trigger>
        <Menu.Content>
          <Menu.RadioGroup value={value} onValueChange={setValue}>
            <Menu.RadioItem value="seoyun">한서윤</Menu.RadioItem>
            <Menu.RadioItem value="jiho">문지호</Menu.RadioItem>
            <Menu.RadioItem value="taemin">오태민</Menu.RadioItem>
          </Menu.RadioGroup>
        </Menu.Content>
      </Menu.Root>
    );
  },
};
