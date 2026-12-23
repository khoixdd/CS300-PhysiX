# PhysiX PA5 — Bảo

| Time | Speaker | Slides | Duration |
| --- | --- | --- | --- |
| 00:00–03:00 | Khôi | 1–6 | 3 minutes |
| 03:00–05:30 | Phúc | 7–8 | 2 minutes 30 seconds |
| 05:30–09:00 | Huy | 9–10 | 3 minutes 30 seconds, including demo |
| 09:00–11:00 | Bảo | 11–12 | 2 minutes |
| 11:00–14:00 | Linh | 13–16 | 3 minutes, including AI |
| 14:00–15:00 | Khôi | 17–18 | 1 minute |

Read the English under Say. Vietnamese cues are for rehearsal. Times use the group timer.

## Slide 11 — Measurement methods

**Bảo · 09:00–09:45**

**Thao tác** — Giải thích hai hình. Không chạy lại demo.

**Say**

The two experiments use different measurement methods.

For the pendulum, a full cycle ends when the bob returns to the same position moving in the same direction. The opposite-direction crossing is only half a cycle. We time several full cycles, then divide the total time by the number of cycles. Manual timing introduces reaction-time error.

For Ohm’s Law, the ammeter is in series and the voltmeter is across the conductor. We record voltage and current together. When calculating resistance, we check the units and avoid dividing by zero.

## Slide 12 — Scientific validation

**Bảo · 09:45–11:00**

**Thao tác** — Chỉ phương trình và đường đi từ reference đến graph. Nói rõ giả thiết.

**Say**

We check scientific correctness using independent reference equations.

For the pendulum, the small-angle reference is two pi times the square root of length divided by gravity. We state the assumptions because a reference is meaningful only within its intended conditions.

For an ideal supported circuit, current equals voltage divided by resistance. The configured instrument model and display rounding also affect the readings users see.

Our checks follow the full path from the equation to the solver, instruments, recorded row and graph. The values must stay consistent across those parts.

This connects testing theory with our project. Verification checks the implementation against expected results. Scientific validation examines whether the model and assumptions are suitable for the experiment. We record tolerances so the checks can be repeated.

Linh will explain our AI and automated testing.

