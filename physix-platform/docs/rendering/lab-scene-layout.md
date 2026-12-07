# 3D laboratory scene layout

Engineering notes for the shared laboratory room and the Simple Pendulum and Ohm's Law apparatus. The 3D scene is **presentation only**: string length, angle, voltage, current and every measurement come from the simulation, and the meshes only display that state.

## Frame and units

- 1 world unit = 1 metre; +Y up; the floor is the XZ plane at `y = 0`; gravity is −Y; +Z points from the bench toward the default viewer.
- All datums live in two pure TypeScript modules with no React or WebGL dependencies. Meshes, cameras and tests all read them:
  - [`labSceneConfig.ts`](../../src/rendering/scenes/labSceneConfig.ts): room, bench, pendulum rig, camera presets and camera bounds.
  - [`ohmsLawLabConfig.ts`](../../src/rendering/scenes/ohmsLawLabConfig.ts): device placements, terminal mounts, socket frames and the solids that leads drape over.
- Every part is placed from its support surface (floor, wall face, shelf top, bench top or a device face), not by a visual nudge. Earlier builds drew the room at an implicit 1.45 units per metre and floated the Ohm's Law apparatus about 1.2 units above the bench. Both problems are removed.

## Room and bench

| Item | Size / position | Support |
| --- | --- | --- |
| Room interior | x −4.2…4.0, z −3.2…4.4, ceiling 3.2 m | — |
| Window wall (+X) | three 1.5 m openings, sill 0.95 m, head 2.55 m; real gaps between wall pieces, aluminium frames and glazing | floor |
| Student bench | 2.0 × 0.9 m laminated-oak top, 36 mm thick, working surface at 0.80 m; steel apron, legs and stretchers | floor (levelling feet) |
| Storage cabinets | two 1.0 × 2.1 × 0.45 m units with glazed upper doors; glassware stands on each shelf top | floor, back wall |
| Whiteboard, clock, safety poster | mounted on wall faces | wall |
| Side counter | 0.9 m top under the first window, with glassware | floor, window wall |
| Stools | 0.62 m seat, behind the bench | floor |

The exterior seen through the windows is a painted backdrop plane outside the room.

## Simple Pendulum apparatus

| Part | Real-world reference |
| --- | --- |
| Cast-iron base | 0.22 × 0.40 × 0.022 m on rubber feet, under the suspension point |
| Stainless rod | Ø 12.7 mm, top at 2.47 m |
| Double boss head | Two perpendicular bores offset 22 mm, so the rod and the arm never cross |
| Arm | Ø 10 mm, reaching forward to the suspension clamp; the swing plane is 0.26 m in front of the rod |
| Suspension | A screw eye whose lowest point is the pivot (`PENDULUM_RIG.pivot`). The string runs from the pivot to the eye on the bob. |
| Protractor | Acrylic, R = 90 mm, fixed to the back face of the clamp behind the string; zero is the vertical through the pivot |
| Bob | Solid steel sphere sized from the selected mass: `r = ∛(3m / 4πρ)`, ρ = 7850 kg/m³ (100 g → 14.5 mm). Presentation only. |
| Metre rule | 1.0 m, lying flat on the bench |

Usability allowances that do not change geometry:

- **Bob pick target:** an invisible 70 mm sphere around the bob, so a real-size bob remains easy to drag.
- **Labels:** keep a constant on-screen size, with offsets in screen units.
- **Angle arc:** a measurement overlay drawn between the protractor and the shortest bob.

## Ohm's Law apparatus

| Device | Size (W × H × D) | Terminals |
| --- | --- | --- |
| DC supply 0–12 V | 0.25 × 0.12 × 0.19 m; aluminium front panel, recessed LCD, knob with 0–12 scale | − / + binding posts on the front panel, pointing forward |
| Knife switch K | 0.13 × 0.014 × 0.065 m porcelain base, brass hinge and jaw | Two posts on the rear edge |
| Resistor board | 0.19 × 0.08 m; wire-wound coil on a ceramic former. X (constantan) and Y (nichrome) differ in wire colour and turns. | `res_in` right, `res_out` left |
| Ammeter / voltmeter | 0.12 × 0.10 × 0.11 m desk meters; sloped dial with mirror band, damped needle (0–600 mA, 0–12 V, ±45°) | Rear-top posts. The ammeter's + post is on its left (incoming current); the voltmeter's is on its right. The dial print matches. |

Binding posts are drawn at the terminal datums, so post, plug and lead share one transform. Several leads on one terminal stack as 4 mm plugs, each seated in the back of the plug below it.

Leads are computed by [`wirePath.ts`](../../src/rendering/controls/wirePath.ts). Each lead:
- leaves its plug along the post axis;
- sags under gravity;
- is relaxed so that it rests on the bench or drapes over the device solids, never passing through them.

## Lighting

- **Key light:** shadow-casting, along the bearing of the nearest ceiling panel. Its 3.4 m shadow frustum is fitted to the bench.
- **Fill:** a cool window light from +X and a hemisphere bounce.
- **Environment map:** built from emitters matching the visible fixtures: four ceiling panels, three windows, wall bounce and a room-tone background. Polished steel therefore reflects a plausible room.
- **Contact shadows:** soft bench-top shadows, captured once.
  - Pendulum capture reach: `PENDULUM_CONTACT_REACH`, kept below the lowest reachable bob, so the moving bob never bakes in.
  - Ohm's Law: re-captured when the leads or the conductor change. Switch toggles do not re-capture: the blade animates after the change, so a capture at that moment would be wrong anyway, and skipping it keeps the toggle responsive (SCRUM-33).
- **Tone mapping:** `NeutralToneMapping`, for faithful apparatus colours. Render mode `light` (used by CI) disables shadows, contact shadows and tone mapping.

## Rendering on demand

Both Canvases use R3F `frameloop="demand"` (SCRUM-33). The pendulum switches to `"always"` only while the bob swings. A frame is drawn when the authoritative snapshot, the labels or the camera change. Animations that ease after a change (the meter needles, the knife-switch blade, the PSU display) keep calling `invalidate()` until they settle. Any new `useFrame` animation must do the same, or it will freeze in an idle scene.

Static apparatus (`LaboratoryRoom`, `RetortStand`, `Protractor`, `MetreRule`, `BenchContactShadows`) is wrapped in `React.memo`. Procedural canvas textures are drawn once per page and cloned (`materials/labTextures.ts`); the live PSU display is the exception. `GuardedCanvas` replaces `<Canvas>` and shows a named message when WebGL 2.0 is unavailable or the context is lost.

## Camera

Default views are `LAB_CAMERA` and `OHMS_CAMERA`. Both scenes navigate with [`LabCameraControls`](../../src/rendering/controls/LabCameraControls.tsx) (updated 07/Dec/2026):

- **Rotate:** left-drag rotates all the way round the apparatus (no azimuth limit). The polar limits keep every orbit extreme above the bench top.
- **Pan:** right-drag (or two fingers) pans. `targetBounds` in each preset keeps the orbit target near the apparatus; a pan stops at the edge.
- **Zoom:** the wheel or a pinch zooms between `minDistance` and `maxDistance`.
- **Room collision:** [`RoomCameraConstraint`](../../src/rendering/controls/RoomCameraConstraint.tsx) slides the camera toward its target whenever an orbit would pass through a wall or the ceiling (`constrainCameraToRoom`).
- **Default view:** the preset is saved as the controls' home state after the target is applied. OrbitControls saves its state in its constructor, before drei sets the target, so a plain `reset()` used to return to a target at the origin. On the wide Ohm's Law bench, `AspectCameraFit` saves the fitted framing instead.
- **Dragging the bob:** the camera stays usable in every phase, including release and timing; it is not part of the measurement. While the bob is held, `useCameraInteraction` pauses orbiting so the drag and the camera never fight. When the camera looks at the swing plane nearly edge-on, the bob drag reads the pointer on a vertical plane facing the camera instead.
- **Pendulum default:** a three-quarter view from the front-left, 1.6 m from the swing centre. It frames the protractor and the bob for every Guided length (0.5–1.0 m), with room under the view toolbar.

## Validation

- **Spatial contract tests:** [`tests/integration/labSceneLayout.test.ts`](../../tests/integration/labSceneLayout.test.ts) runs the datums without WebGL. It checks:
  - steel-bob sizing;
  - base support and clearance for every reachable bob position (0.2–1.5 m strings, ±10° releases);
  - swing-plane clearance from the rod;
  - protractor and arc radii;
  - contact-shadow reach;
  - devices fully on the bench, without footprint overlap (separating-axis test);
  - terminal mounting and plug stacking;
  - lead drape over the bench and equipment;
  - every orbit extreme constrained inside the room, sampled all the way round for unbounded azimuth;
  - every corner of each preset's pan bounds inside the camera bounds;
  - the whiteboard sketches (title, formulas, pendulum, circuit) in separate, non-overlapping regions of the board texture (`WHITEBOARD_LAYOUT` in `labTextures.ts`; each sketch is drawn clipped to its region).
- **Visual debug modes:** `?sceneDebug=orbit` lifts orbit limits; `?sceneDebug=wireframe` draws every surface as wireframe. Any debug mode exposes `window.__physixSetCamera("px,py,pz,tx,ty,tz")` and a read-only `window.__physixScene()` for fixed-view captures.
- **Inspected views (2026-11-24):**
  - Pendulum: reference view, clamp/protractor, bob, base, side, back, elevated, low and room-corner views.
  - Ohm's Law: reference view, supply, meters, switch, resistor, side, back and top views.
  - Captured in headless Chromium (SwiftShader) at 1600 × 1000.
- **Measured at the default camera, standard quality:**

  | Scene | Draw calls | Triangles | Shadow casters |
  | --- | --- | --- | --- |
  | Pendulum | 272 | 57.5k | 102 |
  | Ohm's Law | 236 | 80.8k | 136 |

  These are renderer counts, not frame timings. Frame timing on target classroom hardware is `[NEEDS-VERIFICATION]`.

## Known compromises

- Device dimensions are representative school-kit proportions, not measurements of a specific vendor's kit; matching the school's actual equipment is `[NEEDS-VERIFICATION]`.
- Lead drape uses axis-aligned solids per device; for example, the sloped meter face is treated as a box. Clearance is checked at the sampled centre-line points, not along the interpolated tube between them.
- Labels and the angle arc draw over geometry (`depthTest: false`) so that they stay readable.
