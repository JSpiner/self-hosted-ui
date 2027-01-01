import { Badge, Card, Table, Text } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '컴포넌트/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '행과 열로 비교하는 자료를 보여 줘요. 안에는 평소처럼 `thead`, `tbody`, `tr`, `th`, `td`를 써요.',
      },
    },
    accessibility:
      '- 실제 표 요소를 쓰기 때문에 스크린 리더가 행과 열을 읽어 줘요.\n- 각 행의 이름이 되는 칸은 `th scope="row"`로 써요.\n- 넓은 표는 화면을 깨지 않고 옆으로 스크롤돼요.',
  },
} satisfies Meta<typeof Table>;
export default meta;
type Story = StoryObj;

const rows = [
  ['12.28', '편의점', '-4,500원', '완료'],
  ['12.27', '월급', '3,200,000원', '완료'],
  ['12.25', '택시', '-12,300원', '취소'],
] as const;

const body = (
  <>
    <thead>
      <tr>
        <th>날짜</th>
        <th>내용</th>
        <th data-align="end">금액</th>
        <th>상태</th>
      </tr>
    </thead>
    <tbody>
      {rows.map(([date, name, amount, status]) => (
        <tr key={date}>
          <td>{date}</td>
          <th scope="row">{name}</th>
          <td data-align="end">{amount}</td>
          <td>
            <Badge dot color={status === '완료' ? 'green' : 'grey'}>
              {status}
            </Badge>
          </td>
        </tr>
      ))}
    </tbody>
  </>
);

export const Basic: Story = { name: '기본', render: () => <Table style={{ maxWidth: 560 }}>{body}</Table> };

export const Compact: Story = {
  name: '촘촘하게 보여 주기',
  render: () => (
    <Table density="compact" style={{ maxWidth: 560 }}>
      {body}
    </Table>
  ),
};

export const InCard: Story = {
  name: '카드 안에서 쓰기',
  parameters: {
    docs: {
      description: {
        story:
          '데스크톱에서는 표를 `Card padding="none"` 안에 넣어요. 행을 누를 수 있으면 `interactive`를, 옆 패널이 보여 주는 행에는 `aria-selected`를 줘요. 상태 열은 `Badge dot`이에요.',
      },
    },
  },
  render: () => (
    <Card padding="none" style={{ maxWidth: 560 }}>
      <Table interactive>
        <thead>
          <tr>
            <th>내용</th>
            <th data-align="end">금액</th>
            <th>상태</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([date, name, amount, status], index) => (
            <tr key={date} aria-selected={index === 0 || undefined}>
              <th scope="row">
                {name}
                <Text as="div" level="st10" weight="regular" color="alternative">
                  {date}
                </Text>
              </th>
              <td data-align="end">{amount}</td>
              <td>
                <Badge dot color={status === '완료' ? 'green' : 'grey'}>
                  {status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  ),
};
