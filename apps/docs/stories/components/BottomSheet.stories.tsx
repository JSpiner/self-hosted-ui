import { BottomSheet, Button, ListRow } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/Bottom Sheet',
  component: BottomSheet.Content,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '화면 아래에서 올라오는 시트예요. 모바일에서 짧은 선택이나 몇 가지 입력을 받을 때 써요.\n\n`BottomSheet.Root`가 열림 상태를 갖고, `BottomSheet.Trigger`와 `BottomSheet.Close`는 `render`로 넘긴 버튼처럼 보여요.',
      },
    },
    interfaces: { BottomSheetContentProps: BottomSheet.Content },
    accessibility:
      '- 열리면 초점이 안으로 들어가고, 닫히면 열었던 버튼으로 돌아가요.\n- 아래로 끌거나, 바깥을 누르거나, Esc로 닫을 수 있어요.\n- `title`이 시트의 이름으로 읽혀요. 그래서 필수예요.',
  },
} satisfies Meta<typeof BottomSheet.Content>;
export default meta;
type Story = StoryObj;

export const Basic: Story = {
  name: '제목 붙이기',
  render: () => (
    <BottomSheet.Root>
      <BottomSheet.Trigger render={<Button />}>BottomSheet 열기</BottomSheet.Trigger>
      <BottomSheet.Content title="정렬 기준">최신순으로 보여 주고 있어요.</BottomSheet.Content>
    </BottomSheet.Root>
  ),
};

export const Description: Story = {
  name: '부제목 붙이기',
  render: () => (
    <BottomSheet.Root>
      <BottomSheet.Trigger render={<Button variant="weak" />}>BottomSheet 열기</BottomSheet.Trigger>
      <BottomSheet.Content title="정렬 기준" description="아래로 끌어서 닫을 수 있어요.">
        최신순으로 보여 주고 있어요.
      </BottomSheet.Content>
    </BottomSheet.Root>
  ),
};

export const Cta: Story = {
  name: 'CTA 붙이기',
  render: () => (
    <BottomSheet.Root>
      <BottomSheet.Trigger render={<Button variant="weak" />}>BottomSheet 열기</BottomSheet.Trigger>
      <BottomSheet.Content
        title="약관에 동의해 주세요"
        footer={<BottomSheet.Close render={<Button size="xl" />}>동의하기</BottomSheet.Close>}
      >
        서비스 이용약관과 개인정보 처리방침에 동의해요.
      </BottomSheet.Content>
    </BottomSheet.Root>
  ),
};

export const DoubleCta: Story = {
  name: 'Double CTA 붙이기',
  render: () => (
    <BottomSheet.Root>
      <BottomSheet.Trigger render={<Button variant="weak" />}>BottomSheet 열기</BottomSheet.Trigger>
      <BottomSheet.Content
        title="알림을 켤까요?"
        footer={
          <>
            <BottomSheet.Close render={<Button size="xl" variant="weak" color="neutral" />}>나중에</BottomSheet.Close>
            <BottomSheet.Close render={<Button size="xl" />}>켜기</BottomSheet.Close>
          </>
        }
      >
        입금과 출금을 바로 알려 드려요.
      </BottomSheet.Content>
    </BottomSheet.Root>
  ),
};

export const Options: Story = {
  name: '선택지 보여주기',
  render: () => (
    <BottomSheet.Root>
      <BottomSheet.Trigger render={<Button variant="weak" />}>BottomSheet 열기</BottomSheet.Trigger>
      <BottomSheet.Content title="정렬 기준">
        <div style={{ margin: '0 -24px' }}>
          {['최신순', '금액 높은 순', '이름순'].map((label) => (
            <BottomSheet.Close key={label} render={<ListRow title={label} chevron={false} onClick={() => {}} />} />
          ))}
        </div>
      </BottomSheet.Content>
    </BottomSheet.Root>
  ),
};
