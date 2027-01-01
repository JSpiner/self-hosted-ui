# @jspiner/self-hosted-ui

## 1.2.0

### Minor Changes

- 47c60b0: Gaps found while building the samples.
  - `FieldGroup`: a label, help text and error for a set of radios or checkboxes, a switch or a slider. A `Slider` inside it takes its name from the group, so `aria-label` is now optional on `Slider`.
  - Touch size: `size="lg"` on `Checkbox`, `RadioGroup` / `Radio`, `Switch`, `SegmentedControl` and `TextArea`. A one-line checkbox or radio row is 44px tall.
  - Small size: `size="sm"` (28px) on `TextInput` and `Select`.
  - Toasts take one `action`, such as undo. Pressing it closes the toast.
  - `Menu.RadioGroup` and `Menu.RadioItem` for choosing one value in a menu.
  - `Select` takes `onBlur`. `ListRow` passes `id` and `aria-*` to its element.
  - The label of a `Checkbox`, `Radio` or `Switch` fills the rest of the row.
  - Pressing the padding or a unit inside a `TextInput` focuses the input.

## 1.1.0

### Minor Changes

- 684c3a9: - Toasts can be lifted above a fixed tab bar or bottom action: set `--shu-toast-offset` on `:root`.
  - `TextArea autoGrow` keeps `rows` as its minimum height. An empty field used to shrink to one line.

## 1.0.0

### Major Changes

- 3e23bb3: Rebuild the look for screens that are used all day: a white page, hairlines instead of shadows, 14px type, 32px controls and an ink-coloured main action.

  Breaking:
  - `primary-*` is ink (near-black in light, near-white in dark) instead of blue. Override the four `--shu-color-primary-*` variables to bring a coloured button back.
  - Greys are neutral. `background-alternative` is the quieter surface beside the page, such as a sidebar (`#fafafa` / `#111111`).
  - Type scale is t1 28, t2 24, t3 20, t4 18, t5 16, t6 14, t7 12. The in-between steps are `st1`–`st11`; `st12` and `st13` are gone.
  - Radii: `xs` 4, `sm` 6, `md` 8, `lg` 10, `xl` 12, `2xl` 16.
  - `Button`, `TextInput` and `Select` default to `size="md"` (32px). Button sizes are 28 / 32 / 44 / 52; `TextInput` and `Select` are 32 / 44; `IconButton` is 28 / 32 / 44.
  - `Table` rows are 40px (32px with `density="compact"`), with a 12px header and no header band.
  - `Checkbox`, `Radio`, `Switch` and `SegmentedControl` are smaller.
  - `duration-feedback` is 0.12s.
  - Removed tokens: `primary-hover`, `primary-pressed`, `background-elevated-alternative`, `inverse-primary`, `interaction-disable`, and the `light` font weight.

  Added:
  - `Card` (`padding`, `variant="flat"`): a hairline box for one list, form or object.
  - `Button variant="outline"`. `IconButton variant="border"` is renamed `outline`.
  - `--shu-color-brand-{normal,strong,subtle,label}`: the one hue a project owns. Dark-mode token rules no longer outrank a plain `:root` override.
  - `--shu-color-link`, `--shu-shadow-xs`, `--shu-tracking-tight`.
  - `Badge dot`, `Tabs.List variant="chip"`, `Table interactive` and selected rows (`aria-selected`), `ProgressBar color`.

### Patch Changes

- 9e3bd6e: AGENTS.md: add rules that keep generated screens from looking generic (what to leave out, states, sample data, copy).

## 0.1.0

### Minor Changes

- First release.
  - Design tokens as CSS variables: colour palette and semantic colours, type scale, spacing, radius, shadow, motion durations, easings and springs, with light and dark themes.
  - `ThemeProvider` and `applyTheme`.
  - 36 components: actions, form controls, overlays, display, layout and motion.
  - `AGENTS.md` with usage rules for coding agents.
