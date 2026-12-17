# SCRUM-94 · GPT-4o mini Integration and Contextual AI Assistant

**Owner:** Võ Quốc Linh · **Reviewer (backend contract):** Trần Thiên Phúc · **Branch:** `linh/scrum-94-gpt4o-mini-assistant` (base `main` 08d87e0)
**Sources:** Vision v2.6 (Feature 5, NFR-U7, NFR-U8), Use-Case Specification v3.0 (UC05, UC05-EXT1…3), SAD v2.7.1 §4.4.5 (Tables AI-A, AI-B, AI-C, T-AI-01…15).

## 1. What changed

| Layer | Change |
| --- | --- |
| `physix-server/src/validation.js` | Accepts the SAD v2.7.1 live context (`labMode`, `guidedStep`, `settings`, `readings`, `pendingReading`, `confirmedTrials`, `interactionState`, `contextRevision`, `locale`). `guidedStep` is required in Guided mode and refused in Open Lab (`400 INVALID_REQUEST`). The Build 2 body is still accepted. |
| `physix-server/src/ai.js` | Grounded system prompt (only values in the context, “not measured yet”, pending reading is provisional, the AI cannot operate the lab), learner language (vi/en), `gpt-4o-mini`, `temperature 0.2`, JSON output. Suggestion allow-list of Table AI-C. Built-in guidance in both languages on timeout or provider failure, with `error: TIMEOUT / PROVIDER_ERROR`. |
| `physix-server/src/app.js` | Returns `suggestedAction`, `contextRevision`, `error`; error codes `RATE_LIMITED` (429) and `INVALID_REQUEST` (400). |
| `src/services/aiAssistantService.ts` | `askLiveAssistant()`: 15 s timeout, cancel on leaving the workspace, offline check, error codes, suggestion read-back, revision fingerprint. The API key never reaches the browser; the browser only calls the PhysiX server. |
| `src/features/ai-assistant/assistantLiveContext.ts` (new) | Context builders for both experiments (Table AI-A) and suggestion validation (Tables AI-B, AI-C). |
| `AssistantPanel.tsx`, `AiContextualChatSidebar.tsx`, `OhmsLawAssistant.tsx` | Typed questions go to the live AI in both experiments and both modes. Loading state on Send, unavailable message + built-in guidance + Try again, stale-answer note, suggestion card with Apply/Ignore, question lock while timing, VI/EN. Suggested topics keep their instant built-in answers. |
| Tests and tooling | `tests/integration/aiAssistantContext.test.tsx` (28), `physix-server/tests/ai-live.test.js` (22), 16 new AI-adapter agent cases, `tests/e2e/ai-assistant-live.spec.ts` (5 system scenarios), `npm run test:e2e:ai`, stub provider `physix-server/scripts/stub-openai.mjs`, real-key smoke `physix-server/scripts/ai-live-smoke.mjs`. |

## 2. Acceptance criteria → evidence

| # | Acceptance criterion (Jira) | Evidence | Status |
| --- | --- | --- | --- |
| 1 | Real responses via the backend proxy | Proxy calls the provider with the server-side key (`ai-live.test.js` “real provider answer…”, AI-S1 through the full stack with a stub endpoint). **The real GPT-4o mini run with the team key is still to be recorded** with `ai-live-smoke.mjs`. | Pending live run |
| 2 | API credentials never exposed to the frontend | Key only in `PHYSIX_AI_API_KEY` (server env / Worker secret). AI-S1 checks the browser request has no `Authorization` header and the bundles contain neither the key nor `api.openai.com`; production bundle scanned. Health never returns the key. | Pass (automated) |
| 3 | AI cannot operate the stopwatch, circuit, record/delete measurements, complete Guided, unlock Open Lab | No such action exists in the client; the proxy drops any action outside Table AI-C (`[error] other actions…`, `T-AI-12b`); the only changes are `lengthM`, `massKg`, `sourceVoltageV`, `conductor`, applied through the normal commands after Apply. | Pass (automated) |
| 4 | Suggestions need confirmation and validation | Card shows “current → proposed”; nothing changes before Apply; validation against bounds, lock state, Guided step and revision (integration T-AI-10/11/12, AI-S2, AI-S4, AI-S5). | Pass (automated) |
| 5 | Unmeasured / provisional / confirmed data distinguished | Context sends empty readings and trials when nothing is measured, `pendingReading` flagged “provisional – not confirmed”, confirmed rows only from the store (T-AI-05, 06, 09); prompt rule “not measured yet”. | Pass (automated); wording of real answers to be reviewed in the live run |
| 6 | Stale responses handled | Revision fingerprint; a late answer shows “This answer refers to an earlier state…” and its suggestion is discarded (T-AI-14, AI-S4). | Pass (automated) |
| 7 | Loading feedback ≤ 200 ms | Loading state rendered on Send; measured in the browser between `submit` and `[data-state=sending]` (AI-S1 asserts < 200 ms) and in jsdom. | Pass (automated) |
| 8 | Response or timeout ≤ 15 s | Client timeout 15 s (`ASSISTANT_TIMEOUT_MS`), server `PHYSIX_AI_TIMEOUT_MS=15000`; fake-timer test at 14.999 s / 15 s; AI-S3 timeout scenario. | Pass (automated) |
| 9 | AI failure does not interrupt the lab or stopwatch | Requests are asynchronous; controls stay enabled while waiting and after failure (AI-S1, AI-S3); provider 500 and timeout return built-in guidance. The Pendulum panel is closed from Run to Stop timer, so a request never runs during timing. | Pass (automated) |
| 10 | Vietnamese and English | Prompt language from `locale`; built-in fallback in both languages; panel strings in `vi.ts`; AI-S5 in Vietnamese. | Pass (automated) |
| 11 | Both experiments, Guided and Open Lab | T-AI-15 integration test over the four combinations; AI-S1…S5 cover both experiments in Guided. Open Lab in the browser is covered by the integration test only. | Pass (automated) |
| 12 | NFR-U8 (beside the bench, keyboard) | Existing `accessibility-rendering.spec.ts` still passes with the new panel. | Pass (automated) |
| 13 | All AI tests pass | See section 3. | Pass |

## 3. Results on this branch (17/12/2026, Linux, Node 22.23.5, Chrome 158)

| Run | Command | Result |
| --- | --- | --- |
| Frontend Vitest (all) | `npm test` | 459 passed, 0 failed (20 files) |
| Unit-testing agents | `npm run test:unit` | 439 passed, 0 failed; unit statements frontend 89.38 %, backend 95.99 % |
| Backend direct + generated | `cd physix-server && node --test tests/*.test.js tests/generated/*.js` | 89 passed, 0 failed |
| System E2E (offline build) | part of `npm run coverage:system` | 13 passed, 1 skipped (existing placeholder `mvpDemoWalkthrough`) |
| Live-AI system scenarios | `npm run test:e2e:ai` | 5 passed (AI-S1…AI-S5) |
| System coverage (both runs) | `npm run coverage:system` | Statements **82.98 %** (1507/1816), branches 70.26 %, functions 82.09 %, lines 87.05 % |
| Lint / types / format | `npm run lint`, `tsc -b`, `npm run format:check` | Clean |

These results were produced on the branch before it is merged; record the merged commit SHA when the team reruns them for SCRUM-104 / SCRUM-103. Screenshots: `docs/test/evidence/SCRUM-94/`.

## 4. Still to do before closing SCRUM-94

1. Set the Worker secret once: `wrangler secret put PHYSIX_AI_API_KEY` (Phúc or whoever holds the Cloudflare account). Check `https://physix.physix.workers.dev/api/health` shows `"ai":"provider"`.
2. Run `node physix-server/scripts/ai-live-smoke.mjs https://physix.physix.workers.dev` and attach the JSON plus a screenshot of a real answer in each experiment. Review each answer by hand (grounded, right language, no invented measurement, no claim to have acted).
3. Open the PR, ask Phúc to review the backend contract, and coordinate the merge with SCRUM-101 (`AiContextualChatSidebar.tsx`, `PendulumWorkspace.tsx`, `OhmsLawWorkspace.tsx`, `vi.ts` overlap).
4. Rerun the AI tests on the integrated release candidate and record the SHA.

## 5. Known limits

- Open Lab of both experiments is verified at integration level (mocked network), not in the browser, because the browser scenarios would first need a passing Guided attempt.
- The stub provider proves the chain and the safety rules; it does not judge answer quality. Answer quality is reviewed in the live run (step 2 above).
- The revision is a fingerprint of the context, not a store counter: equal state gives equal revision, so returning to an earlier state makes an old answer current again. This is intended.
