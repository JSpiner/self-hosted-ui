import { cssVar, duration, springs } from '@jspiner/self-hosted-ui/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

const meta = {
  title: '파운데이션/Motion',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '움직임 토큰은 두 종류예요. **스프링**(`--shu-spring-{이름}`과 `--shu-spring-{이름}-duration`)은 자리를 옮기거나 크기가 바뀌는 것에, **지속 시간**(`--shu-duration-{역할}`)은 나타나고 사라지는 것에 써요. 규칙은 가이드의 "모션"에 있어요.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const caption = { fontSize: 12, color: cssVar('color-label-alternative') } as const;

function Tracks({ rows }: { rows: Array<{ label: string; transition: string }> }) {
  const [on, setOn] = useState(false);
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
}

export const Springs: Story = {
  name: '스프링',
  render: () => (
    <Tracks
      rows={Object.keys(springs).map((name) => ({
        label: `spring-${name}`,
        transition: `transform ${cssVar(`spring-${name}-duration`)} ${cssVar(`spring-${name}`)}`,
      }))}
    />
  ),
};

export const Durations: Story = {
  name: '지속 시간',
  render: () => (
    <Tracks
      rows={Object.keys(duration).map((name) => ({
        label: `duration-${name}`,
        transition: `transform ${cssVar(`duration-${name}`)} ${cssVar('easing-standard')}`,
      }))}
    />
  ),
};
