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
- **Lab workspace shell** ([`components/lab/workspace/`](../../src/components/lab/workspace/LabWorkspace.tsx), updated 07/Dec/2026): every experiment uses `LabWorkspace` and its parts, so layout, type, spacing and controls are identical across labs. From top to bottom:
  - `LabHeader`: a 56 px header with the back link, title and subtitle, mode pill and actions (language, Lab assistant).
  - `ProgressStrip`: Guided trials or steps as numbered dots; Open Lab uses `.open-lab-banner`.
  - The body: a three-column grid with the **Instructions** panel (left, 300 px), the 3D stage, and the **Controls & data** panel (right, 340 px). Each panel has a hide/show button and collapses to a 46 px labelled rail; the stage takes the freed width, and the canvas resizes with its container. The open/closed state is remembered per experiment (`physix.panels.<lab>` in localStorage). Below 1100 px the instructions start collapsed. Panel bodies scroll and are focusable regions, so keyboard users can scroll them.
  - The stage: `StageToolbar` (Default view, Apparatus labels, quality where offered, fullscreen) top-right; `StageHint` ("Drag to rotate · Right-drag to pan · Scroll to zoom") bottom-centre; `.stage-overlay` with `.stage-message` status and notice cards (tones `info`, `success`, `warning`, `danger`) top-left.
  - `StageBar`: the docked action bar under the stage, with the status text on the left and the main actions on the right.
  - `LabFooter`: the restart action and the session note.
- **Cards:** `.lab-card` with `.lab-card-heading` / `.lab-card-title` (icon + title) for every panel section.
- **Instructions:** `InstructionGuide` shows four sections in the same order in every lab: what to do (numbered), where to interact, expected result (green tint) and common mistakes (amber tint). The content lives with the experiment (`PHASE_COPY[phase].guide` for the pendulum, `OHMS_LAW_STEPS[n].guide` for Ohm's Law) and must match the simulation's actual rules.
- **Instrument readings:** monospace values in their quantity colour, with the unit as smaller sans text.

## Breakpoints

| Width | Library and pages | Laboratory workspaces |
| --- | --- | --- |
| > 1100 px | Auto-fill card grid (≈ 290 px minimum per card) | Instructions, stage and Controls & data side by side (300 / flexible / 340 px; 268 / 300 px below 1280 px, where the toolbar shows icons only). Either panel can collapse to a rail. |
| 761–1100 px | Two-column card grid; tighter gutters | Same three columns; the instructions start collapsed, progress captions and the navigation hint are hidden. |
| ≤ 760 px | Single column; stacked intro | One column: the stage (about 62 % of the viewport height, with its action bar) first, then the instruction and control panels. |
| ≤ 560 / 480 px | Header keeps the brand, library link, language and help | Header controls stay on one row; the assistant button shows its icon only and keeps its accessible name. |

The Ohm's Law scene widens its camera framing on portrait canvases (`AspectCameraFit`), so the whole bench stays in view.
