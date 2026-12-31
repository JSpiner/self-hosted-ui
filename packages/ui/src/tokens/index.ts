export * from './palette';
export * from './scale';
export { type SemanticColor, semanticColors, shadows, type Themed } from './semantic';
export * from './spring';

/** `cssVar('color-label-normal')` -> `var(--shu-color-label-normal)`. */
export const cssVar = (name: string) => `var(--shu-${name})`;
