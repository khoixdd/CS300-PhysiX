# UI design system

Every page and both laboratory workspaces share one set of design tokens, defined in [`src/index.css`](../../src/index.css). New UI uses these tokens; it does not add hard-coded colours, sizes or inline styles.

## Tokens

| Group | Tokens | Notes |
| --- | --- | --- |
| Type | `--font-sans`, `--font-display`, `--font-mono` | The system UI stack (Segoe UI on Windows) for text. `--font-mono` is used for instrument readings. |
| Type scale | `--text-2xs` 11 · `--text-xs` 12 · `--text-sm` 13 · `--text-base` 14 · `--text-md` 15 · `--text-lg` 17 · `--text-xl` 20 · `--text-2xl` 26 · `--text-3xl` 28–36 (fluid) | 11 px is the floor for interface text. Smaller sizes appear only in decorative illustrations and SVG plot labels, where px are drawing units. |
| Ink | `--ink`, `--ink-2`, `--muted`, `--subtle` | From headings down to tertiary text. |
| Brand | `--blue`, `--blue-hover`, `--blue-soft`, `--blue-line` | Used for primary actions, active states and eyebrows. |
| Surfaces | `--canvas`, `--surface`, `--surface-2`, `--line`, `--line-strong`, `--pale` | Page background, cards, insets and dividers. |
| States | `--success`, `--warning`, `--danger` (each with a `-soft` tint) | Status banners, badges and pills. |
| Quantities | `--volt`, `--amp`, `--ohm`, `--watt` | Colour-coding for voltage, current, resistance and power readings. |
| Space | `--space-1` … `--space-8` (4 px grid), `--gutter` (16–32 px, fluid) | Page and header padding use `--gutter`. |
| Shape | `--radius-sm` 8 · `--radius` 12 · `--radius-lg` 16; `--shadow-sm`, `--shadow`, `--shadow-lg` | |

## Shared patterns

- **Buttons:** `.button.primary` / `.secondary` / `.dark`, with `.small-button` for dense toolbars.
- **Eyebrows:** `.eyebrow` labels are uppercase 11 px with 0.12 em tracking.
- **Lab chrome:** both workspaces use a white 56 px header (back link, title, mode pill, actions) over the 3D stage. Panels are white or frosted cards with `--radius` corners.
- **Instrument readings:** monospace values in their quantity colour, with the unit as smaller sans text.

## Breakpoints

| Width | Library and pages | Laboratory workspaces |
| --- | --- | --- |
| > 1100 px | Auto-fill card grid (≈ 290 px minimum per card) | The scene fills the stage. Pendulum panels float over it; the Ohm's Law controls sit in a 384 px sidebar. |
| 761–1100 px | Two-column card grid; tighter gutters | Ohm's Law: the scene sits on top, with controls in a card grid below. Pendulum panels narrow. |
| ≤ 760 px | Single column; stacked intro | The scene is about 52 % of the viewport height. Panels stack below it in reading order; the pendulum action bar is sticky. |
| ≤ 560 / 480 px | Header keeps the brand, library link, language and help | Header controls stay on one row; the assistant button shows its icon only and keeps its accessible name. |

The Ohm's Law scene widens its camera framing on portrait canvases (`AspectCameraFit`), so the whole bench stays in view.
