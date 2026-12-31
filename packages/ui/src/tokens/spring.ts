/**
 * Springs as CSS easing. A spring is described by how long it feels (`duration`, seconds)
 * and how much it overshoots (`bounce`, 0 = none). CSS cannot run a spring, so each one is
 * sampled into a `linear()` easing plus the time it takes to settle.
 */
export interface SpringPreset {
  duration: number;
  bounce: number;
}

export const springPresets = {
  /** No overshoot. The default for surfaces and layout changes. */
  smooth: { duration: 0.35, bounce: 0 },
  /** Quick, with a barely visible overshoot. For small controls. */
  snappy: { duration: 0.28, bounce: 0.15 },
  /** Clearly overshoots. For playful emphasis; use sparingly. */
  bouncy: { duration: 0.4, bounce: 0.35 },
} as const satisfies Record<string, SpringPreset>;

export type SpringName = keyof typeof springPresets;

/** Position of a unit spring at time `t` (seconds). 0 at rest start, settling on 1. */
export function springPosition({ duration, bounce }: SpringPreset, t: number): number {
  const omega = (2 * Math.PI) / duration;
  const zeta = 1 - bounce;
  if (zeta >= 1) return 1 - Math.exp(-omega * t) * (1 + omega * t);
  const damped = omega * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * omega * t) * (Math.cos(damped * t) + ((zeta * omega) / damped) * Math.sin(damped * t));
}

/** Seconds until the spring stays within 0.1% of its target. */
export function springSettleTime({ duration, bounce }: SpringPreset): number {
  const omega = (2 * Math.PI) / duration;
  const zeta = Math.min(1 - bounce, 1);
  // The envelope e^(-zeta*omega*t) bounds the remaining movement; critical damping needs a little longer.
  const time = Math.log(1000) / (zeta * omega);
  return bounce === 0 ? time * 1.35 : time;
}

const round = (value: number, digits: number) => Number(value.toFixed(digits));

export function springToCss(preset: SpringPreset, samples = 32) {
  const settle = springSettleTime(preset);
  const points = Array.from({ length: samples + 1 }, (_, i) => {
    if (i === samples) return '1';
    return String(round(springPosition(preset, (settle * i) / samples), 4));
  });
  return { easing: `linear(${points.join(', ')})`, duration: `${round(settle, 3)}s` };
}

export const springs = Object.fromEntries(
  Object.entries(springPresets).map(([name, preset]) => [name, springToCss(preset)]),
) as Record<SpringName, { easing: string; duration: string }>;
