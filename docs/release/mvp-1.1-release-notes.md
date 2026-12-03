# PhysiX MVP 1.1 — release notes

> Published as the GitHub release [`mvp-1.1`](https://github.com/khoixdd/CS300-PhysiX/releases/tag/mvp-1.1) on 2026-12-03. The tag names the commit that was deployed and tested.

| | |
| --- | --- |
| Tag | `mvp-1.1` (annotated) |
| Tested commit | `50fc9777183a833f6b8780bd30d7193326566e11` (merge of pull request #14 into `main`; its code is identical to the branch commit `4008b5b`) |
| Release date | 2026-12-03 |
| Public application | <https://physix.physix.workers.dev> (one Cloudflare Worker: page and API on the same origin) |
| Public API health | <https://physix.physix.workers.dev/api/health> (reports `"release": "50fc977…"`) |
| Deployment | [Deploy to Cloudflare run 47042813778](https://github.com/khoixdd/CS300-PhysiX/actions/runs/47042813778) (verify → deploy → smoke, all passed) |
| Previous release | [`mvp-1.0`](mvp-1.0-release-notes.md) (`53337f7`, Build 3) |
| Team | Phy6 / Group 04, CS300 — Elements of Software Engineering |

MVP 1.1 keeps everything in [MVP 1.0](mvp-1.0-release-notes.md) and implements the team decisions of 03/Dec/2026 recorded in the [PA5 register](<../../Project Assignments/PA5/README.md>).

## Changes since MVP 1.0

### Laboratory
- **Ohm's Law assistant panel.** Ohm's Law now has the same in-lab assistant panel as the pendulum. It opens beside the bench, works from the keyboard (NFR-U8), knows the current Guided step and circuit state, and is advisory only: it never changes the circuit.
- **Session persistence for every experiment.** The Simple Pendulum now keeps confirmed trials, progress and answers across a page reload in the same browser session (`physix_pendulum_session`), as Ohm's Law already did. A provisional reading is not restored. A damaged or incompatible saved session is ignored as a whole instead of being partly loaded.

### Assistant backend
- **Input limits (SAD v2.7 §5.4).** A question holds at most 500 characters and the live experiment context at most 16 KB (UTF-8 JSON). The browser answers over-limit requests from built-in guidance without calling the backend, and the server rejects them with HTTP 400.
- **Rate limit per browser tab, with a per-IP ceiling.** Each tab sends a random anonymous id (`X-PhysiX-Client`, no personal data, kept in sessionStorage). The limit is 20 requests per minute per tab and 120 per minute per public IP, so students sharing a school IP each get their own allowance. Requests without a valid id share the per-IP allowance.

### Documentation
- **SAD v2.7** in Markdown and the **PA5 document register** (`Project Assignments/PA5/`).
- Repository-wide review of the Markdown documents: misplaced files moved, links and anchors fixed (0 broken links across 47 files), Pandoc `{#id}` anchors repaired in the PA2–PA4 snapshots.
- Configuration management: tags `build-1` (`f29ac91`) and `build-2` (`30527c2`) added for the earlier builds.

## Verification at the tested commit

| Evidence | Result |
| --- | --- |
| CI verify job (lint, `tsc`, Vitest) | 141 passed (10 files) |
| CI verify job (physix-server, node:test) | 16 passed, 0 failed |
| Deployment smoke test against the public URL | 20 passed, 0 failed, 2 skipped (AI mode not asserted because no key is set; CORS not used on one origin). `release=50fc977…`, `cf-placement=remote-IAD`. Evidence: `docs/test/evidence/SCRUM-34/smoke-mvp-1.1.json` and `health-mvp-1.1.json` |
| Playwright E2E against the public URL (`PHYSIX_E2E_BASE_URL`) | 13 passed, 1 skipped (intentional placeholder), in 1.1 min. Run in Microsoft Edge 158 with Playwright 1.64.1, because Chrome was not installed on the test machine. Includes the pendulum reload check and the Ohm's Law assistant test |
| Final system and regression test report | Pending: [SCRUM-32](https://physix.atlassian.net/browse/SCRUM-32) |

## Known limitations

- **Live AI is not active yet.** The Worker secret `PHYSIX_AI_API_KEY` is not set, so `/api/health` reports `ai: built-in`, and the panels are not yet connected to the proxy ([SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94)). Both panels show built-in guidance only. Setting the secret needs no redeploy.
- **Performance on the reference computer (Core i3 8th gen, 8 GB, integrated GPU) has not been measured yet.** Current figures come from one Core i7 laptop with 2× CPU throttling (SCRUM-33). This is the remaining `[NEEDS-VERIFICATION]` in SAD v2.7.
- **Firefox and Safari have not been verified.** Chromium-based browsers (Chrome 156, Edge 158) have been verified.
- **Ohm's Law Open Lab terminal wiring is pointer-only.** Guided wiring has the keyboard alternative **Auto-wire**.
- **Content-error reports** are stored only when the optional Workers KV namespace is bound (`/api/feedback` returns 503 otherwise; `/api/health` reports `storage: none`).
- **Below 760 px width** the assistant panel covers the lab until closed. Desktop and laptop are the supported targets.
- **Not in this release:** accounts, cloud history, CSV export and teacher class management.

## Run it yourself

See [MVP 1.0 — Run it yourself](mvp-1.0-release-notes.md#run-it-yourself) and the [deployment guide](PhysiX_Deployment_Guide.md).
