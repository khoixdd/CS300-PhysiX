# PhysiX PA5 — Linh

| Time | Speaker | Slides | Duration |
| --- | --- | --- | --- |
| 00:00–03:00 | Khôi | 1–6 | 3 minutes |
| 03:00–05:30 | Phúc | 7–8 | 2 minutes 30 seconds |
| 05:30–09:00 | Huy | 9–10 | 3 minutes 30 seconds, including demo |
| 09:00–11:00 | Bảo | 11–12 | 2 minutes |
| 11:00–14:00 | Linh | 13–16 | 3 minutes, including AI |
| 14:00–15:00 | Khôi | 17–18 | 1 minute |

Read the English under Say. Vietnamese cues are for rehearsal. Times use the group timer.

## Slide 13 — Contextual AI assistant

**Linh · 11:00–11:45**

**Thao tác** — Panel đã mở đúng bước. Hỏi “What should I do at this step?” Chỉ nhận xét câu trả lời sau khi quan sát thật.

**Say**

Our assistant knows the selected experiment, current step and relevant measurements. I will ask what to do at this step.

We check whether its answer matches the lab in front of us. If it suggests changing a setting, the user must confirm. The app checks that the change is still allowed before applying it.

If the service fails, built-in guidance lets the experiment continue. The assistant supports learning, while the simulation controls the physics.

## Slide 14 — Test plan

**Linh · 11:45–12:25**

**Thao tác** — Giải thích các cấp kiểm thử.

**Say**

We planned tests at different levels.

Unit tests check individual parts, such as a formula or input rule. Integration tests check how parts work together. Browser tests follow actions a user would perform.

We cover normal inputs, boundary values and errors. We also check retry, reload and AI failure.

Each executed case needs an actual result, pass or fail, tester and date. This gives another person enough information to understand and repeat the check.

## Slide 15 — Automated test results

**Linh · 12:25–13:05**

**Thao tác** — Đọc số rõ ràng, nhấn simulated AI.

**Say**

Our ten testing agents create cases, run them and write reports.

The recorded run passed four hundred and forty-one unit tests. The browser run passed forty-one tests, with one duplicate test skipped. Five separate tests used a simulated AI service.

We also link scenarios to features. The current mapping covers forty-one of forty-three features, pending review. This is requirements traceability. It helps us see which behavior has evidence and which still needs checking.

## Slide 16 — Code coverage

**Linh · 13:05–14:00**

**Thao tác** — Chỉ hai thanh và mốc 80%. Chuyển mic cho Khôi.

**Say**

Code coverage answers a different question. How much code did the tests actually run?

The recorded statement coverage was ninety-two point zero six percent for unit tests and eighty-four point eight two percent for system tests. Both were above the required eighty percent.

Unit coverage includes selected app logic and backend code. System coverage here measures the browser app, so we report the results separately.

These figures apply to the version identified on the slide, before Gemini. The final version needs its own measurement. Coverage shows what ran, while assertions check whether the result was correct.

Khôi will close with our quality requirements and lessons.

