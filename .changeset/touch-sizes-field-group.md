---
'@jspiner/self-hosted-ui': minor
---

Gaps found while building the samples.

- `FieldGroup`: a label, help text and error for a set of radios or checkboxes, a switch or a slider. A `Slider` inside it takes its name from the group, so `aria-label` is now optional on `Slider`.
- Touch size: `size="lg"` on `Checkbox`, `RadioGroup` / `Radio`, `Switch`, `SegmentedControl` and `TextArea`. A one-line checkbox or radio row is 44px tall.
- Small size: `size="sm"` (28px) on `TextInput` and `Select`.
- Toasts take one `action`, such as undo. Pressing it closes the toast.
- `Menu.RadioGroup` and `Menu.RadioItem` for choosing one value in a menu.
- `Select` takes `onBlur`. `ListRow` passes `id` and `aria-*` to its element.
- The label of a `Checkbox`, `Radio` or `Switch` fills the rest of the row.
- Pressing the padding or a unit inside a `TextInput` focuses the input.
