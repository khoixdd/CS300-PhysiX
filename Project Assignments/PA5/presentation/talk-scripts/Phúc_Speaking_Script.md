# PhysiX PA5 — Phúc

| Time | Speaker | Slides | Duration |
| --- | --- | --- | --- |
| 00:00–03:00 | Khôi | 1–6 | 3 minutes |
| 03:00–05:30 | Phúc | 7–8 | 2 minutes 30 seconds |
| 05:30–09:00 | Huy | 9–10 | 3 minutes 30 seconds, including demo |
| 09:00–11:00 | Bảo | 11–12 | 2 minutes |
| 11:00–14:00 | Linh | 13–16 | 3 minutes, including AI |
| 14:00–15:00 | Khôi | 17–18 | 1 minute |

Read the English under Say. Vietnamese cues are for rehearsal. Times use the group timer.

## Slide 7 — Application architecture

**Phúc · 03:00–04:30**

**Thao tác** — Chỉ từng vùng trên sơ đồ theo lời nói. Dừng ngắn ở browser → backend → Gemini.

**Say**

Thank you, Khôi. This is our application architecture.

We chose a layered client–server design. Each part has a clear job.

In the browser, React provides the interface. TypeScript helps us define the data and actions shared between components. Zustand coordinates the current step, settings and recorded trials.

The simulation core calculates the physics and checks valid actions. Three.js and React Three Fiber display the laboratory, moving objects and instruments. The scene uses the calculated state to present the experiment.

The browser also sends AI questions to our custom backend. That backend checks the request and calls Gemini. The API key stays on the server. Cloudflare serves the application files and API through one Worker.

This applies separation of concerns. We can test the physics without rendering the room, and change the AI provider without rewriting the simulation. The diagram also shows browser-session storage, which supports recovery within the tab’s session.

## Slide 8 — Physics and recorded data

**Phúc · 04:30–05:30**

**Thao tác** — Chỉ Calculate → Present → Record. Chuyển mic cho Huy.

**Say**

Let us follow one measurement through the design.

First, the solver calculates the physical state. For the pendulum, it advances in fixed steps of one millisecond. A slower screen update does not change that calculation interval.

Second, the scene and instruments show values from this state. They must agree with each other.

Third, confirming a trial saves a snapshot. That recorded value must stay unchanged when the next trial begins.

This design gives us clear responsibilities and makes errors easier to investigate. We can ask whether a problem comes from calculation, display or recording. It also keeps AI suggestions subject to the same validation rules.

Huy will now show these ideas in the app.

