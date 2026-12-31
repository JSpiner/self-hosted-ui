import { IconButton, TextButton, Tooltip } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeartIcon, Row, Stack } from '../helpers';

const meta = { title: 'Components/Actions' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const TextButtons: Story = {
  render: () => (
    <Stack>
      <Row>
        <TextButton>더 보기</TextButton>
        <TextButton color="neutral">취소</TextButton>
        <TextButton color="danger">삭제</TextButton>
        <TextButton underline>약관 보기</TextButton>
        <TextButton disabled>비활성</TextButton>
      </Row>
      <Row>
        <TextButton size="sm">작게</TextButton>
        <TextButton size="md">보통</TextButton>
        <TextButton size="lg">크게</TextButton>
      </Row>
    </Stack>
  ),
};

export const IconButtons: Story = {
  render: () => (
    <Row>
      {(['clear', 'fill', 'border'] as const).map((variant) =>
        (['sm', 'md', 'lg'] as const).map((size) => (
          <Tooltip key={variant + size} content={`${variant} · ${size}`}>
            <IconButton aria-label="좋아요" variant={variant} size={size}>
              <HeartIcon />
            </IconButton>
          </Tooltip>
        )),
      )}
    </Row>
  ),
};
