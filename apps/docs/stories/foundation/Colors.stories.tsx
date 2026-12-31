import { type ColorFamily, colorSteps, cssVar, palette, semanticColors } from '@jspiner/self-hosted-ui/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = { title: 'Foundation/Colors' } satisfies Meta;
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
