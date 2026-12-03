# PhysiX MVP 1.0 (Build 3) — release notes

> Published as the GitHub release [`mvp-1.0`](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.0) on 2026-12-03. The tag names the commit that was deployed and tested.

| | |
| --- | --- |
| Tag | `mvp-1.0` (SDP v2.5 configuration management: `build-1`, `build-2`, `mvp-1.0`) |
| Tested commit | `53337f7b9aafe04031f3e5b1259b97de3cb1c996` (branch `phuc/sprint-5`; it reaches `main` with the next merged pull request) |
| Release date | 2026-12-03 |
| Public application | <https://physix.physix.workers.dev> (one Cloudflare Worker: page and API on the same origin) |
| Public API health | <https://physix.physix.workers.dev/api/health> (reports the deployed commit as `release`) |
| Previous release | `v0.2.0` (`30527c2`, 2026-11-29) |
| Team | Phy6 / Group 04, CS300 — Elements of Software Engineering |

## What PhysiX 1.0 provides

PhysiX is a browser-based 3D physics laboratory for **Grade 11 Physics (Kết nối tri thức)**. Vietnamese is the default language, and an English option is remembered between visits. Teachers use the same laboratory interface for demonstrations.

### Simple Pendulum (UC03.1)
- **Guided Lab:** a prepared 3D bench with a support stand, protractor and metre rule.
  - Six planned trials compare length, mass and release angle.
  - The learner drags the bob or uses the keyboard to set the release angle, and times ten oscillations with a manual stopwatch (T key or buttons).
  - Each reading is provisional until the learner chooses **Next trial** or **Retry**.
- **Results:** a table of confirmed readings, a period plot, comparison of trial pairs, three conclusion groups, and a PDF lab report.
- **Open Lab:** available after the Guided assessment passes. Learners choose their own supported settings; out-of-range values are refused with an explanation.
- **Physics:** an RK4 solver with a fixed 1 ms step, independent of the rendering frame rate.

### Ohm's Law (UC03.2)
- **Guided Lab:** a six-step procedure.
  - The learner wires the circuit, checks it, closes switch K, and measures conductors X (20 Ω) and Y (100 Ω) at 2, 4, 6, 8 and 10 V.
  - Each recorded row is provisional until **Confirm**; **Measure again** discards only that row.
  - Controls are locked while a row is provisional.
- **Analog instruments:** analog ammeter and voltmeter, with realistic or ideal meter resistance. Wiring faults (short circuit, bypass, meter placement and polarity) are detected and explained.
- **Results:** I–U graph, series tables and a conclusion check.
- **Session persistence:** confirmed rows, progress and answers survive a page reload in the same browser session; a provisional row does not.
- **Open Lab:** unlocked by passing the Guided assessment.

### Level 2 contextual assistant
- **Backend proxy:** the custom backend (`physix-server`) proxies OpenAI `gpt-4o-mini`.
  - The key is held only in the server environment.
  - It applies PII scrubbing and a limit of 20 requests per minute per student.
  - Answers are advisory and never change the simulation.
- **Fallback:** when the provider is unavailable, slow (15 s timeout) or rate-limited, the laboratory continues with built-in guidance.
- **Panel integration:** not included at the tested commit. [SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94) connects the in-lab panel to the proxy for both experiments.
- **Live AI at release time:** the OpenAI key (`PHYSIX_AI_API_KEY`) is not configured yet, so `/api/health` reports `ai: built-in` and the proxy answers with built-in guidance. The provider path is enabled by `wrangler secret put PHYSIX_AI_API_KEY`, which needs no redeploy.

### Quality work in Sprint 5
- **[SCRUM-96](https://physix.atlassian.net/browse/SCRUM-96):** Ohm's Law provisional rows, the AF8 lock, and session data integrity. See the [report](../test/SCRUM-96_Ohms_Law_Validation_Report.md).
- **[SCRUM-33](https://physix.atlassian.net/browse/SCRUM-33):** 3D performance and accessibility. See the [report](../test/SCRUM-33_Performance_Accessibility_Report.md).
  - Idle labs no longer redraw, and every control responds in ≤ 200 ms.
  - The assistant panel opens beside the bench and can be used from the keyboard (NFR-U8).
  - A missing WebGL 2.0 is explained instead of leaving a blank view.
- **[SCRUM-34](https://physix.atlassian.net/browse/SCRUM-34):** production deployment as one Cloudflare Worker (`wrangler.jsonc`: static assets + `/api/*`, no cold start, deployed from the CLI); a runtime-agnostic API handler shared by the Worker and the Node/Docker backend; secret-safe ignore rules; and a deployment smoke test. See the [deployment guide](PhysiX_Deployment_Guide.md).

## Verification at the tested commit

| Evidence | Result |
| --- | --- |
| `npm run lint`, `npx tsc -b` (physix-platform) | Pass |
| `npm test` (Vitest: scientific + integration) | 121 passed (9 files) |
| `npm test` (physix-server, node:test: Node and Worker entries) | 14 passed |
| Playwright E2E (local production preview) | Not re-run at this commit; the full suite was run against the public URL instead (next rows) |
| Deployment smoke test against the public URL | 21 passed, 0 failed, 1 skipped (CORS not used: same origin). Run with `--expect-ai built-in`; `cf-placement: remote-IAD`. Evidence: `docs/test/evidence/SCRUM-34/smoke-mvp-1.0.json` and `health-mvp-1.0.json` |
| Playwright E2E against the public URL (`PHYSIX_E2E_BASE_URL`) | 12 passed, 1 skipped (intentional placeholder), in 9.0 min. Includes the Guided pendulum six-trial flow, PDF and Open Lab; the Guided Ohm's Law flow with reloads; locale; catalog; NFR-U8; and the WebGL 2.0 fallback. Evidence: `docs/test/evidence/SCRUM-34/e2e-deployed.txt` |
| Performance targets (Chromium 156, Edge 158; 2× CPU throttling) | All pass. See the SCRUM-33 report |
| Final system and regression test report | Pending: [SCRUM-32](https://physix.atlassian.net/browse/SCRUM-32) |

## Known limitations

- **Performance on the reference computer (Core i3 8th gen, 8 GB, integrated GPU) has not been measured yet.** Current figures come from a Core i7 laptop with 2× CPU throttling (SCRUM-33).
- **Firefox and Safari have not been verified.** Chrome/Chromium 156 and Edge 158 have been verified.
- **Live AI is not active yet.** The OpenAI key is not configured, and the in-lab panel is not yet connected to the proxy (SCRUM-94), so the assistant shows built-in guidance only. Ohm's Law has no assistant panel yet.
- **Ohm's Law Open Lab terminal wiring is pointer-only.** Guided wiring has the keyboard alternative **Auto-wire**.
- **The AI rate limit (20 requests/minute) is counted per public IP and per Cloudflare location.** A school computer room behind one IP shares the limit; extra questions fall back to built-in guidance.
- **OpenAI region checks:** the API Worker is placed near US East so OpenAI sees a supported region. Verify `source=provider` after each deployment.
- **Content-error reports** are stored only when the optional Workers KV namespace is bound (`/api/feedback` returns 503 otherwise).
- **Below 760 px width** the assistant panel covers the lab until closed. Desktop and laptop are the supported targets.
- **Not in this release:** accounts, cloud history, password reset and the mail gateway (designed for Release 2), CSV export, and teacher class management. The curriculum JSON catalog files and several store/provider modules are empty scaffolds (listed in [SAD v2.7 §6.2](<../../Project Assignments/PA5/04_Rup_Sad/PhysiX_SAD_v2.7.md#62-source-code-directory-tree-mvp-10>)).

## Run it yourself

```powershell
# Node 22.15.0 (see .nvmrc)
cd physix-platform
npm ci
npm run dev            # http://localhost:5173 — works offline with built-in guidance
npm run build          # production bundle in dist/
```

The optional backend is in `physix-server/` (`npm start`); see its README. Production deployment is described in the [deployment guide](PhysiX_Deployment_Guide.md).

## 7. Publishing checklist (maintainers)

1. Merge the release branch to `main` through a reviewed pull request, and wait for the CI checks to pass.
2. The **Deploy to Cloudflare** workflow deploys that `main` commit automatically; wait for its verify, deploy and smoke jobs to pass. The first time only, run `wrangler secret put PHYSIX_AI_API_KEY`. Confirm that `/api/health` reports `"release": "<SHA>"` and `"ai": "provider"`.
3. In `physix-platform/`, run `npm run smoke:deploy -- --app https://physix.…workers.dev --expect-ai provider --out ../docs/test/evidence/SCRUM-34/smoke-mvp-1.0.json`. Optionally run the E2E suite against the URL as well.
4. Fill every ⟨…⟩ above and commit the evidence (docs only). Merging it redeploys identical code under a new commit; the tag must still name the commit that was smoke-tested in step 3.
5. Tag and publish:
   ```powershell
   git tag -a mvp-1.0 <tested SHA> -m "PhysiX MVP 1.0 (Build 3)"
   git push origin mvp-1.0
   gh release create mvp-1.0 --title "PhysiX MVP 1.0 (Build 3)" --notes-file docs/release/mvp-1.0-release-notes.md --verify-tag
   ```
