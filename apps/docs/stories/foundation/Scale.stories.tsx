import { cssVar, duration, radius, space, springs, zIndex } from '@jspiner/self-hosted-ui/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const meta = { title: 'Foundation/Scale and motion' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const caption = { fontSize: 12, color: cssVar('color-label-alternative') } as const;
const box = { background: cssVar('color-primary-subtle'), border: `1px solid ${cssVar('color-line-normal')}` } as const;

export const Space: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      {Object.keys(space).map((step) => (
        <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <code style={{ ...caption, width: 90 }}>space-{step}</code>
          <div style={{ width: cssVar(`space-${step}`), height: 16, background: cssVar('color-primary-normal') }} />
        </div>
      ))}
    </div>
  ),
};

export const Radius: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      {Object.keys(radius).map((name) => (
        <div key={name}>
          <div style={{ ...box, width: 80, height: 80, borderRadius: cssVar(`radius-${name}`) }} />
          <div style={caption}>radius-{name}</div>
        </div>
      ))}
    </div>
  ),
};

export const Shadow: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', padding: 24 }}>
      {['sm', 'md', 'lg', 'xl'].map((name) => (
        <div key={name}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 16,
              background: cssVar('color-background-floating'),
              boxShadow: cssVar(`shadow-${name}`),
            }}
          />
          <div style={{ ...caption, marginTop: 12 }}>shadow-{name}</div>
        </div>
      ))}
    </div>
  ),
};

export const Motion: Story = {
  render: function Render() {
    const [on, setOn] = useState(false);
    const rows = [
      ...Object.keys(springs).map((name) => ({
        label: `spring-${name}`,
        transition: `transform ${cssVar(`spring-${name}-duration`)} ${cssVar(`spring-${name}`)}`,
      })),
      ...Object.keys(duration).map((name) => ({
        label: `duration-${name}`,
        transition: `transform ${cssVar(`duration-${name}`)} ${cssVar('easing-standard')}`,
      })),
    ];
    return (
      <div style={{ display: 'grid', gap: 10, maxWidth: 520 }}>
        <button type="button" onClick={() => setOn((v) => !v)} style={{ justifySelf: 'start' }}>
          재생
        </button>
        {rows.map((row) => (
          <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <code style={{ ...caption, width: 170 }}>{row.label}</code>
            <div style={{ flex: 1, height: 20 }}>
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  background: cssVar('color-primary-normal'),
                  transform: on ? 'translateX(280px)' : 'none',
                  transition: row.transition,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  },
};

export const Layers: Story = {
  render: () => (
    <ul style={{ margin: 0, paddingLeft: 20 }}>
      {Object.entries(zIndex).map(([name, value]) => (
        <li key={name}>
          <code>z-{name}</code> · {value}
        </li>
      ))}
    </ul>
  ),
};
