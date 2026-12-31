import { Badge, Divider, ProgressBar, Skeleton, Spinner, Text } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Row, Stack } from '../helpers';

const meta = { title: 'Components/Display and feedback' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const TextLevels: Story = {
  render: () => (
    <Stack style={{ gap: 8 }}>
      <Text as="h2" level="t2" weight="bold" color="strong">
        이번 달 쓴 돈
      </Text>
      <Text as="p" level="t5">
        본문은 t5를 씁니다. 화면에서 가장 많이 읽히는 크기입니다.
      </Text>
      <Text as="p" level="t6" color="alternative">
        보조 설명은 t6에 alternative 색을 씁니다.
      </Text>
      <Text as="p" level="t7" color="assistive">
        캡션은 t7에 assistive 색을 씁니다.
      </Text>
      <Text as="p" level="t6" color="negative">
        오류 문구는 negative 색을 씁니다.
      </Text>
      <Text as="p" lineClamp={2} style={{ maxWidth: 260 }}>
        두 줄까지만 보여 주고 나머지는 말줄임표로 자릅니다. 목록의 설명처럼 길이를 알 수 없는 글에 씁니다.
      </Text>
    </Stack>
  ),
};

const colors = ['blue', 'teal', 'green', 'red', 'orange', 'yellow', 'purple', 'grey'] as const;

export const Badges: Story = {
  render: () => (
    <Stack>
      <Row>
        {colors.map((color) => (
          <Badge key={color} color={color}>
            {color}
          </Badge>
        ))}
      </Row>
      <Row>
        {colors.map((color) => (
          <Badge key={color} color={color} variant="fill">
            {color}
          </Badge>
        ))}
      </Row>
      <Row>
        <Badge size="sm">작게</Badge>
        <Badge size="md">보통</Badge>
        <Badge size="lg">크게</Badge>
      </Row>
    </Stack>
  ),
};

export const Dividers: Story = {
  render: () => (
    <Stack style={{ maxWidth: 360 }}>
      <Text>항목 사이</Text>
      <Divider />
      <Text>양쪽 여백</Text>
      <Divider inset="20px" />
      <Text>섹션 사이</Text>
      <Divider variant="section" />
      <Row>
        <Text>세로</Text>
        <Divider orientation="vertical" />
        <Text>구분</Text>
      </Row>
    </Stack>
  ),
};

export const Skeletons: Story = {
  render: () => (
    <Row style={{ alignItems: 'flex-start', maxWidth: 360 }}>
      <Skeleton variant="circle" width={40} />
      <div style={{ flex: 1 }}>
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" />
        <Skeleton height={96} radius={12} style={{ marginTop: 8 }} />
      </div>
    </Row>
  ),
};

export const Loading: Story = {
  render: () => (
    <Stack style={{ maxWidth: 360 }}>
      <Row>
        <Spinner size="sm" />
        <Spinner />
        <Spinner size="lg" />
        <span style={{ color: 'var(--shu-color-primary-normal)' }}>
          <Spinner label="결제하는 중" />
        </span>
      </Row>
      <ProgressBar aria-label="업로드" value={64} />
      <ProgressBar aria-label="업로드" value={30} size="sm" />
      <ProgressBar aria-label="처리 중" value={null} />
    </Stack>
  ),
};
