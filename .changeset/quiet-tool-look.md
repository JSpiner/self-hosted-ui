---
'@jspiner/self-hosted-ui': minor
---

Rebuild the look around tool-style products: neutral greys, an ink-coloured `primary`, hairline inputs and tables, smaller radii and denser controls.

Breaking:

- `primary-*` is now ink (black in light, near-white in dark) instead of blue. Override the six `--shu-color-primary-*` variables to bring a brand colour back.
- Type scale is t1 28, t2 24, t3 20, t4 18, t5 16, t6 14, t7 12. The in-between steps are now `st1`–`st11`; `st12` and `st13` are gone.
- Radii: `lg` 10, `xl` 14, `2xl` 20.
- `Button`, `TextInput` and `Select` default to `size="md"` (36px). Sizes are 28 / 36 / 44 / 52.
- `Checkbox`, `Radio`, `Switch`, `IconButton` and `SegmentedControl` are smaller.

Added:

- `Button variant="outline"`.
- `--shu-color-link`.
- `--shu-tracking-tight`, applied to titles of 18px and up.
