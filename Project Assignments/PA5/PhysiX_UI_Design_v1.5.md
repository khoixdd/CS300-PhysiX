# PhysiX UI Design — Implementation Update

| Field | Record |
| --- | --- |
| Version / date | **1.5.2 draft**, 20/Dec/2026 |
| Owner / reviewer | Huy, SCRUM-35/95/98; Khôi reviews product acceptance |
| Preparation | AI-assisted synchronization for Khôi; Huy's review not yet recorded |
| Previous design | [PA4 UI Design v1.4](../PA4/PA4-Group04/PhysiX_UI_Design.docx) |
| Inspected implementation | Main `f50d5ea` and separate SCRUM-95 branch `87f44f6` |
| Architecture / sources | [SAD v2.7.1](04_Rup_Sad/PhysiX_SAD_v2.7.md), [engineering design system](../../physix-platform/docs/ui/design-system.md), [scene/camera notes](../../physix-platform/docs/rendering/lab-scene-layout.md) |

This working revision documents the implemented workspace and camera changes since UI v1.4. It supplements the prior Library/Introduction/Results descriptions and records the current behavior of both laboratories. It is not a new participant study, approved usability checklist or formatted Word submission. The team prepares the Word revision separately; no blue-revision formatting is claimed here.

## Language selection during Pendulum measurement · 20 December

Khôi approved the [NFR-U7 exception](PhysiX_PA5_Scope_and_Acceptance_Matrix.md) for both Pendulum modes. Choose VI/EN before **Chuẩn bị / Run**. From that click, the selector stays disabled while positioning the bob, after release and while timing. Explain the lock in the selected language. Restore the selector when timing stops, before the user records the result. Keep the measured value, trial settings and confirmed rows intact when the language changes.

The [workspace](../../physix-platform/src/features/pendulum-workspace/PendulumWorkspace.tsx) uses the [measurement lock](../../physix-platform/src/experiments/simple-pendulum/pendulumControls.ts) for `armed`, `released` and `timing` in 10a89ee. This exception does not extend to Ohm’s Law.

## Branch review · 15 December

Sections 1–7 describe the main layout. The following changes exist on [Huy’s branch](https://github.com/khoixdd/CS300-PhysiX/compare/a293860...87f44f6) only. The [three design options](https://github.com/khoixdd/CS300-PhysiX/tree/3c94a94/docs/analysis-and-design/SCRUM-95-ui) are proposals. No PO selection or usability approval is inferred.

| Screen | Learner action and visible response | Review before acceptance |
| --- | --- | --- |
| Library and Introduction | Browse the 17 illustrated entries. Choose one of two runnable labs. Watch a VI/EN walkthrough before starting. | Check language changes, caption timing and the distinction between planned entries and executable lessons. |
| Guided Pendulum | Set the prompted length, release the bob and start at a left-to-right center crossing. Count zero, ignore the opposite crossing, then increment on each same-direction return. Stop manually at ten. | The 0–10 counter follows video timestamps only. Check seeking, replay, slider keyboard steps and an unprompted learner run. |
| Pendulum Open Lab | Choose N before measuring. The count locks during the trial. Confirmed rows retain their count and period after refresh. | Validate 5 and 20, invalid counts, Retry and restored records. Recheck direct dragging in the original Edge environment. |
| Ohm and shared controls | Consult the circuit diagram and wiring cues. Use the consolidated help control and consistent wiring actions. | Capture a wrong connection, successful recovery and keyboard access at laptop width in VI and EN. |

Huy supplies screenshots on the integrated build. Bảo checks the physical explanation and Khôi records the learner outcome. The [early report](https://github.com/khoixdd/CS300-PhysiX/blob/297604f/docs/test/SCRUM-95_Pendulum_Workflow_Validation.md) predates both later UI commits.

**15 December Jira review.** Huy’s [SCRUM-95](https://physix.atlassian.net/browse/SCRUM-95) update reports a 38-second teaching video and a local drag pass on `1171734`. The later 0–10 counter is outside that test record. On the integrated version, observe whether a learner can find the guide with the panel collapsed, identify zero, ignore the reverse crossing and stop at N unaided. Record tester, date, SHA, viewport and browser.

Under [SCRUM-35](https://physix.atlassian.net/browse/SCRUM-35), keep the same instructions in Help and both guides. Under [SCRUM-98](https://physix.atlassian.net/browse/SCRUM-98), record the object, phase, expected action, actual message and recovery for any interaction complaint. Check both languages. Use the approved exception above for the PA5 walkthrough.

## 1. Scope and design continuity

The current executable scope remains Simple Pendulum and Ohm's Law. Guided is primary; experiment-specific Open Lab remains gated by that experiment's successful Guided assessment. Planned catalog entries remain unavailable. The prior v1.4 Library selection and hybrid Results selection remain the reference unless an accepted later change is recorded.

The material change is a shared workspace used by both labs. Source owners introduced it in the 7 December UX update; this document describes that implementation and the remaining acceptance work. It adds no registration, classroom, grading, LMS or arbitrary apparatus-combination requirement.

## 2. Screen purposes, content and use

| Screen | Purpose and content | How the learner uses it / change since v1.4 |
| --- | --- | --- |
| Library and Introduction | Find an experiment, distinguish availability, read objectives/apparatus/model and enter Guided | Prior navigation remains; the workspace update does not establish that Grade–Chapter–Lesson metadata is complete. SCRUM-98 still owns curriculum/UX acceptance |
| Pendulum Guided workspace | Prepare the prescribed trial, release the bob, time oscillations manually, review/confirm measurements | Shared Instructions / 3D stage / Controls & data layout; phase-specific instructions and docked actions. Guided N remains 10 |
| Ohm Guided workspace | Follow circuit setup, voltage sequence, provisional confirmation and assessment | Same shared workspace; circuit diagnostics provide a specific fault, physical explanation and correction using the same diagnosis as the solver/readiness check |
| Experiment-specific Open Lab | Explore supported settings after the corresponding unlock; preserve confirmed records | Uses the same shell. Pendulum selected N remains an implementation gap against UC03.1.3; the fixed 10 display is documented, not approved as a requirement change |
| Results / comparison | Review labelled immutable records, plots and the applicable Guided assessment | Prior design remains the reference; screenshots and acceptance must be reconciled to the new workspace navigation |
| Assistant beside a workspace | Read contextual guidance while retaining the lab state | Existing shared panel remains; production mode is built-in at the checkpoint. A real provider response is not claimed |

## 3. Shared laboratory layout

Source: [LabWorkspace.tsx](../../physix-platform/src/components/lab/workspace/LabWorkspace.tsx) and [lab-workspace.css](../../physix-platform/src/components/lab/workspace/lab-workspace.css).

| Element | Content and operation |
| --- | --- |
| Header | Back navigation, experiment title/subtitle, mode and permitted language/assistant actions |
| Progress strip | Numbered Guided trial/step indicators; Open Lab uses its own mode banner |
| Instructions panel | Left panel containing the current instruction. Hide/show collapses it to a labelled rail; its scroll region can receive focus |
| Stage | Central 3D bench, status/notice overlays and camera navigation |
| Controls & data panel | Right panel containing experiment-specific settings, measurement widgets and recorded data; hide/show releases stage width |
| Stage toolbar | Default view, apparatus labels, quality where offered and fullscreen |
| Docked action bar | Current status and permitted primary actions under the stage |
| Footer | Restart action and session information |

Panel state is remembered per experiment under `physix.panels.<lab>` in localStorage. This is a view preference, separate from confirmed measurements in sessionStorage. Without a remembered preference, Instructions starts collapsed below 1100 px. At the narrow layout breakpoint (≤760 px), the stage/action area is followed by the panels. These are implemented breakpoints, not a new claim that phones are the primary supported target.

## 4. Instruction and diagnostic content

`InstructionGuide` consistently presents: **what to do**, **where to interact**, **expected result**, and **common mistakes**. Pendulum content follows its current phase; Ohm content follows its Guided step. Huy should check the wording against the experiment-specific use cases and both languages.

Ohm faults now come from [circuitDiagnosis.ts](../../physix-platform/src/simulation-core/solvers/electrical/circuitDiagnosis.ts), shared by readiness, solver and UI. The interface can explain a short circuit, bypass, ammeter in parallel, voltmeter in series, missing/loose connection, missing loop part and reversed/misplaced meters. [ohmsLawCopy.ts](../../physix-platform/src/features/ohms-law-workspace/ohmsLawCopy.ts) supplies Vietnamese/English explanations and terminal-specific corrections. See the [diagnosis contract](../../physix-platform/docs/physics/ohms-law-circuit-diagnosis.md).

The diagnostic update does not change the prescribed X/Y values or authorize recording an invalid circuit as a valid measurement. Final regression should cover fault priority, accepted alternative series order, signs of readings and consistency between notices and solver results.

## 5. Camera and apparatus interaction

Source: [LabCameraControls.tsx](../../physix-platform/src/rendering/controls/LabCameraControls.tsx), [useCameraInteraction.ts](../../physix-platform/src/rendering/controls/useCameraInteraction.ts) and the scene notes.

- Left drag rotates; right drag pans within the configured target bounds; wheel/pinch zooms within the distance bounds.
- Room constraints prevent the camera from crossing walls/ceiling. Default view restores the saved framing.
- Apparatus dragging temporarily pauses camera orbit so the two gestures do not compete. The camera otherwise remains available during the experiment.
- The Pendulum default view is closer to the apparatus; an edge-on pointer-plane fallback is implemented for bob dragging.

These source changes are relevant to OBS-97-01, but no reproduction/retest of that original Edge failure is asserted by this documentation update. Current CI success is separately recorded in the [checkpoint](../../docs/test/evidence/2026-12-08-document-sync/checkpoint.json).

## 6. Measurement and preservation rules retained

| Experiment | Rules to retain and verify |
| --- | --- |
| Pendulum | Run prepares; release and manual stopwatch are independent. Stop creates a provisional reading; Retry discards that reading, confirmation retains a snapshot. Guided requires its six trials/assessment; Pause/Resume is absent |
| Ohm | Wiring/switch/sequence guards apply. Record is provisional; Confirm commits and advances progress; Measure Again discards only the provisional row. Controls lock while a row is pending |
| Both | Confirmed records and applicable progress restore in the same tab; provisional data is not trusted/restored. Restart confirmation and separation of Guided/Open Lab data must remain correct |

No layout or camera change permits a second physics calculation in the UI or modification of confirmed rows. The current source still fixes Pendulum displayed/calculated N at 10; Huy's selected-N acceptance work remains open.

## 7. Screenshots, usability and acceptance follow-up

| Evidence needed on accepted build | Owner / reviewer | Current status |
| --- | --- | --- |
| Both Guided workspaces: panels open/collapsed, active instruction and measurement/data state | Huy; Khôi reviews | Current-build screenshots not captured by this synchronization |
| Assistant beside each bench and keyboard focus/close/return behavior | Huy/Phúc; Linh supports AI | Repeat against the new layout; do not reuse old screenshots as current evidence |
| Ohm fault explanation and recoverable correction | Huy/Phúc; Bảo checks physics | Source implementation recorded; final screenshot/scenario mapping required |
| Default view, pan/orbit bounds and bob drag in original Edge environment | Phúc/Huy | Source changes recorded; OBS-97-01 disposition still needed |
| VI/EN and state preservation under NFR-U7 | Huy and Linh | PO decision recorded. Check in-app Help and verify both modes on the candidate |
| Participant/usability follow-ups from PA4 Sections 8.2–8.3 | Huy; Khôi reviews actual acceptance | Prior records retain their provenance; no new sessions, retests or signatures invented |
| User/Teacher Guides and final UI Word copy | Huy | Reconcile instructions/images with this build before submission |

Final acceptance also needs the supported browser/reference-hardware checks already disclosed in SCRUM-32/33. This draft does not close SCRUM-35/95/98 or alter their Jira status.

## Revision history

| Date | Version | Change |
| --- | --- | --- |
| 29/Nov/2026 | 1.4, PA4 | Prior selected designs and walkthrough/usability records retained in the supplied PA4 document |
| 08/Dec/2026 | 1.5 draft | Source-derived synchronization of the 7 December shared shell, instruction/diagnosis content and camera behavior; explicit screenshot, review and remaining requirement gaps |

| 15/Dec/2026 | 1.5.1 draft | Documented unmerged walkthrough, wiring and timing changes separately from main. |
| 20/Dec/2026 | 1.5.2 draft | Documented the approved selector lock and recovery boundaries. |
