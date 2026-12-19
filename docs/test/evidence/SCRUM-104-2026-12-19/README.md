# SCRUM-104 · Gemini Helium browser check · 19 December 2026

Edge 159.0.4402.55 at 1600 × 1000 opened a private local Vite preview of the production build on `phuc/scrum-104-rc` (base `3d77aef` plus the local Gemini adapter and timing test edit). The preview proxied `/api` to the local Node server. Its health endpoint reported `gemini-helium`. The public Worker at `5953016` reported `gpt-4o-mini`, so these results apply only to the local demo.

| Guided lab | Live response | Observed loading delay |
| --- | --- | --- |
| [Simple Pendulum](pendulum.png) | [Trial 1](pendulum.json) requested 0.50 m. The field stayed at 0.80 m until Apply, then showed 0.50 m. | 9.4 ms |
| [Ohm’s Law](ohms-law.png) | [Step 1](ohms-law.json) identified conductor X, incomplete wiring, an open switch and 0 V. | 6.6 ms |

Each browser request returned HTTP 200 with `source=provider`, `degraded=false` and the matching context revision. The panel displayed the returned answer. Playwright then blocked the assistant endpoint for a second question in each lab. Built-in guidance appeared and the length input or Auto-wire button remained enabled.

The delays measure the submit event through a DOM mutation observer detecting the sending state. Each value is a single observation. The frontend integration test now starts after typing and checks the 200 ms threshold before running accessible-role assertions. The full frontend suite passed 461/461.
