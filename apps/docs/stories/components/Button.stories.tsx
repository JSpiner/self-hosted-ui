import { Button } from '@jspiner/self-hosted-ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: '확인' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['fill', 'weak'] },
    color: { control: 'inline-radio', options: ['primary', 'neutral', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'xl'] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const row = { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' } as const;

export const Matrix: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 16 }}>
      {(['fill', 'weak'] as const).map((variant) => (
        <div key={variant} style={row}>
          {(['primary', 'neutral', 'danger'] as const).map((color) => (
            <Button key={color} {...args} variant={variant} color={color}>
              {variant} {color}
            </Button>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Button key={size} {...args} size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
};

export const States: Story = {
  render: (args) => (
    <div style={row}>
      <Button {...args}>기본</Button>
      <Button {...args} disabled>
        비활성
      </Button>
      <Button {...args} loading>
        저장하는 중
      </Button>
    </div>
  ),
};

export const FullWidth: Story = { args: { fullWidth: true, size: 'xl' } };
