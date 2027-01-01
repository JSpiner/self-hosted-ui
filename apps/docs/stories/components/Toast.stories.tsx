import { Button, ToastProvider, useToast } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { Row } from '../helpers';

const meta = {
  title: '컴포넌트/Toast',
  component: ToastProvider,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          "방금 한 일의 결과를 잠깐 알려 줘요. 화면을 막지 않고 저절로 사라져요.\n\n앱의 뿌리에 `ToastProvider`를 한 번 두고, 어디서든 `useToast()`로 띄워요.\n\n```tsx\nconst toast = useToast();\ntoast.show('복사했어요');\ntoast.show({ title: '저장하지 못했어요', description: '잠시 후 다시 시도해 주세요', type: 'error' });\n```",
      },
    },
    interfaces: { ToastProviderProps: ToastProvider },
    accessibility:
      '- 스크린 리더가 내용을 읽어 줘요.\n- 저절로 사라지므로 꼭 읽어야 하는 내용이나 행동 버튼은 넣지 않아요. 그런 경우에는 `AlertDialog`를 써요.',
  },
} satisfies Meta<typeof ToastProvider>;
export default meta;
type Story = StoryObj;

function Show({
  children,
  ...options
}: {
  children: ReactNode;
  title: string;
  description?: string;
  type?: 'success' | 'error';
  action?: { label: string; onClick: () => void };
}) {
  const toast = useToast();
  return (
    <Button variant="weak" color="neutral" onClick={() => toast.show(options)}>
      {children}
    </Button>
  );
}

export const Basic: Story = { name: '기본', render: () => <Show title="복사했어요">토스트 띄우기</Show> };

export const Type: Story = {
  name: '종류',
  render: () => (
    <Row>
      <Show title="저장했어요" type="success">
        성공
      </Show>
      <Show title="저장하지 못했어요" type="error">
        오류
      </Show>
    </Row>
  ),
};

export const Description: Story = {
  name: '설명 붙이기',
  render: () => (
    <Show title="저장하지 못했어요" description="잠시 후 다시 시도해 주세요" type="error">
      토스트 띄우기
    </Show>
  ),
};

export const Action: Story = {
  name: '되돌리기 붙이기',
  parameters: {
    docs: {
      description: {
        story:
          '되돌릴 수 있는 일에는 `action`으로 짧은 버튼을 하나 붙여요. 누르면 토스트가 닫혀요. 버튼을 누를 시간이 필요하니 `duration`을 늘려요.',
      },
    },
  },
  render: () => (
    <Show title="해결로 표시했어요" action={{ label: '되돌리기', onClick: () => {} }}>
      토스트 띄우기
    </Show>
  ),
};
