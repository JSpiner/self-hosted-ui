// @vitest-environment node
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { buildTokensCss } from './css';
import { palette, semanticColors, typography } from './index';

test('tokens.css is up to date with the token sources (run `npm run tokens`)', () => {
  const committed = readFileSync(new URL('../styles/tokens.css', import.meta.url), 'utf8');
  expect(committed).toBe(buildTokensCss());
});

test('palette anchors', () => {
  expect(palette.blue.light[500]).toBe('#3182f6');
  expect(palette.grey.light[900]).toBe('#191f28');
  expect(palette.grey.dark[900]).toBe('#ffffff');
});

test('every semantic palette reference points at a variable the stylesheet declares', () => {
  const css = buildTokensCss();
  const declared = new Set([...css.matchAll(/(--shu-[a-z0-9-]+):/g)].map((m) => m[1]));
  const referenced = [...css.matchAll(/var\((--shu-[a-z0-9-]+)\)/g)].map((m) => m[1]);
  expect(referenced.length).toBeGreaterThan(0);
  for (const name of referenced) expect(declared, name).toContain(name);
  expect(Object.keys(semanticColors).length).toBeGreaterThan(40);
});

test('light and dark declare the same variables', () => {
  const css = buildTokensCss();
  const names = (block: string) => [...block.matchAll(/(--shu-[a-z0-9-]+):/g)].map((m) => m[1]);
  const light = css.split('[data-theme="light"] {')[1]?.split('}')[0] ?? '';
  const dark = css.split('[data-theme="dark"] {')[1]?.split('}')[0] ?? '';
  expect(names(light).length).toBeGreaterThan(100);
  expect(names(dark)).toEqual(names(light));
});

test('type scale is in rem', () => {
  expect(typography.t5).toEqual({ fontSize: '1.0625rem', lineHeight: '1.59375rem' });
});
