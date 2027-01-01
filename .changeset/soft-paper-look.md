---
'@jspiner/self-hosted-ui': minor
---

Soften the look after the designs on tryjuice.ai: paper cards on a tinted canvas, pill controls, roomier rows and one brand hue per project.

Breaking:

- Radii: `xs` 6, `sm` 8, `md` 12, `lg` 16, `xl` 20, `2xl` 28. Buttons, icon buttons, badges and segmented controls are pills.
- Control sizes are 32 / 40 / 48 / 56 (`sm` / `md` / `lg` / `xl`).
- `Table` rows are 56px, with a 12px header.
- Inputs and the `outline` button sit on `background-normal` instead of being transparent. `background-alternative` is now the desktop canvas (`#f6f6f4` / `#111111`).
- `--shu-tracking-tight` is `-0.02em`.

Added:

- `Card` (`padding`, `variant="flat"`).
- `--shu-color-brand-{normal,strong,subtle,label}`: the project's one hue. Dark-mode token rules no longer outrank a plain `:root` override.
- `--shu-shadow-xs`.
- `Badge dot`, `Tabs.List variant="pill"`, `TextInput variant="pill"`, `Table interactive` and selected rows (`aria-selected`), `ProgressBar color`.
