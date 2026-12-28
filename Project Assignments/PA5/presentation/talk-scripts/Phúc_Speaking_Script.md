# PhysiX · Phúc

29 December 2026 · Group 04 · SCRUM-32 v0.13 · 15 minutes including the demo.

Speak the English paragraphs. Follow the Vietnamese cues silently. Use slides 19–20 only for questions. Times are rehearsal targets.

[Speaker order](README.md)

## Slide 7 — Application architecture

**Phúc · 03:00–04:30**

**Thao tác** — Lần theo mũi tên bên trái trước. Sau đó chỉ sang Worker và Gemini.

**Say**

Let’s follow one click. When a student confirms a reading, the React interface sends an action to our Zustand store. The store keeps track of the current step and which readings the student has accepted.

We built the browser app in TypeScript. The simulation core handles the physics and checks the circuit. Three.js draws the scene through React Three Fiber. The instruments and table use the same calculated values. We use session storage to restore readings when a student refreshes the same tab.

Now follow the second path. When a student asks for help, the browser sends the question and the current lab step to our backend. One Cloudflare Worker serves the app and handles the API. It calls Gemini and keeps the key on the server. The student must confirm a suggested change, and the lab checks it again before applying it.

## Slide 8 — Physics and recorded data

**Phúc · 04:30–05:30**

**Thao tác** — Chỉ cách tách dữ liệu tạm và đã xác nhận. Phân biệt lưu với khôi phục. Báo Huy mở thư viện.

**Say**

Why separate the physics from the graphics? Think of two laptops drawing the same pendulum at different frame rates. We want them to use the same physics. Our solver advances in steps of one millisecond. The renderer draws the motion between those steps. We can test the solver without opening a 3D scene.

We keep a temporary reading separate from a confirmed one. Each confirmed row is a snapshot. We also learned to test saving and reloading together. In one long session, the app accepted a reading it could not restore. Linh will explain that test. First, Huy will show how a student records a trial.
