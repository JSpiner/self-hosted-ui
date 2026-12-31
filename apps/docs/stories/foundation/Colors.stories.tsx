import { type ColorFamily, colorSteps, cssVar, palette, semanticColors } from '@jspiner/self-hosted-ui/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: '파운데이션/Colors',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '색상은 두 층이에요. **팔레트**는 색 자체의 이름이고 **시맨틱**은 쓰임새의 이름이에요. 화면에서는 시맨틱 색상만 써요. 값은 테마에 따라 바뀌므로 위쪽 도구 막대에서 테마를 바꿔 보세요.\n\n모든 변수는 `--shu-color-`로 시작해요. 예: `var(--shu-color-label-normal)`',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const caption = { fontSize: 12, color: cssVar('color-label-alternative') } as const;
const swatch = (name: string) =>
  ({
    height: 48,
    borderRadius: 8,
    background: cssVar(name),
    border: `1px solid ${cssVar('color-line-normal')}`,
  }) as const;

export const Palette: Story = {
  name: '기본 색상',
  render: () => (
    <div style={{ display: 'grid', gap: 20 }}>
      {(Object.keys(palette) as ColorFamily[]).map((family) => (
        <div key={family}>
          <strong>{family}</strong>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, minmax(0, 1fr))', gap: 8, marginTop: 8 }}>
            {colorSteps.map((step) => (
              <div key={step}>
                <div style={swatch(`color-${kebab(family)}-${step}`)} />
                <div style={caption}>{step}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const Semantic: Story = {
  name: '시맨틱 색상',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
      {Object.keys(semanticColors).map((name) => (
        <div key={name}>
          <div style={swatch(`color-${name}`)} />
          <div style={caption}>{name}</div>
        </div>
      ))}
    </div>
  ),
};
