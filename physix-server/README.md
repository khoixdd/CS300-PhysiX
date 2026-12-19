# PhysiX API (custom backend)

Small service that keeps private AI credentials and writable data off the browser. It replaces the rejected Supabase/BaaS direction (SAD Decision K4) and has **no third-party dependencies**.

The API is one Fetch-API handler (`src/app.js`, web-standard `Request`/`Response`) with two entries:

| Entry | Runtime | Used for | Storage | Rate-limit key |
| --- | --- | --- | --- | --- |
| `src/worker.js` | Cloudflare Workers ([`wrangler.jsonc`](../wrangler.jsonc)) | **Production**, on the same origin as the SPA | optional Workers KV (`FEEDBACK_KV`) | IP + tab id via `AI_RATE_LIMITER`, IP via `AI_IP_RATE_LIMITER` |
| `src/index.js` | Node 22 built-in `http` | local development, Docker, CI | JSON files in `PHYSIX_DATA_DIR` | socket address, or the first `X-Forwarded-For` hop when `PHYSIX_TRUST_PROXY=true` |

## Run

```powershell
cd physix-server
npm test       # node:test suite (Node entry and Worker entry with fake bindings)
npm start      # Node entry on http://localhost:8787
```

To run the production Worker locally (with the built SPA), run `wrangler dev` from the repository root.

To configure the Node entry, copy `.env.example` to `physix-server/.env` and fill in the values. `npm start` and `npm run dev` load it automatically (`node --env-file-if-exists=.env`). Shell variables work as well. `.env*` files are git-ignored and excluded from the Docker image. Never commit real keys. In production the same handler runs as a Cloudflare Worker: public settings are `vars` in [`wrangler.jsonc`](../wrangler.jsonc), and the OpenAI key is the Worker secret `PHYSIX_AI_API_KEY` (`wrangler secret put`). See the [deployment guide](../docs/release/PhysiX_Deployment_Guide.md).

```powershell
docker build -t physix-api physix-server   # from the repository root; runs as the unprivileged node user
```

## Endpoints

| Method | Route | Purpose |
| :-- | :-- | :-- |
| `GET` | `/api/health` | Liveness, `storage` (`json-files`, `workers-kv` or `none`), `ai` (`provider` or `built-in`), the model when a provider is configured, and the deployed commit (`release`). It never returns the key |
| `POST` | `/api/ai/assist` | Contextual Level 2 assistant proxy (advisory only, no state mutations) |
| `POST` | `/api/feedback` | Record a content error report as `R-YYYY-NNNN` |
| `GET` | `/api/feedback/:id` | Read one stored report |

`POST /api/ai/assist` accepts the live context of SAD v2.7.1 (Table AI-A), sent by both lab workspaces since SCRUM-94:

```json
{ "experimentId": "ohms-law", "experimentVersion": "ohms-law@1.1", "labMode": "guided",
  "guidedStep": { "index": 3, "title": "Measure conductor X at 2, 4, 6, 8, 10 V" },
  "settings": { "conductor": "X", "sourceVoltageV": 6 }, "readings": { "voltmeterV": 5.99 },
  "pendingReading": null, "confirmedTrials": [ { "conductor": "X", "sourceV": 2, "U_V": 2.0, "I_A": 0.0998 } ],
  "interactionState": { "pendingRow": false }, "contextRevision": 12, "locale": "vi", "question": "…" }
```

`guidedStep` is required in Guided mode and refused in Open Lab (`400 INVALID_REQUEST`). The question holds 1–500 characters, the context at most 16 KB as UTF-8 JSON and at most 60 confirmed rows. The Build 2 body `{ experimentId, stepIndex, question, verifiedStateSummary? }` is still accepted.

The proxy sends a grounded system prompt (answer only from the context, "not measured yet" when a value is missing, a pending reading is provisional, the AI cannot operate the lab) to the Chat Completions API with `gpt-4o-mini`, `temperature 0.2` and JSON output. The reply is `{ answer, source, degraded, error, suggestedAction, experimentId, contextRevision }`. `suggestedAction` is kept only for the allow-list of Table AI-C (`lengthM`, `massKg` for the pendulum; `sourceVoltageV`, `conductor` for Ohm's Law) and is applied by the browser only after the learner confirms it and the experiment validates it. On timeout (`PHYSIX_AI_TIMEOUT_MS`, 15 s) or provider failure the reply is built-in guidance in the learner's language with `degraded: true` and `error: "TIMEOUT"` or `"PROVIDER_ERROR"`. The endpoint strips PII and applies two rate limits (`429` with `code: "RATE_LIMITED"`):

- 20 requests/minute per browser tab, identified by the client IP plus the anonymous `X-PhysiX-Client` header (a random UUID the browser keeps in `sessionStorage`; no personal data);
- at most 120 requests/minute per IP (`PHYSIX_AI_RATE_MAX`, `PHYSIX_AI_IP_RATE_MAX`).

Behind a hosting proxy, set `PHYSIX_TRUST_PROXY=true` so that the first `X-Forwarded-For` hop is used as the client IP. The default Chat Completions adapter requires `PHYSIX_AI_PROVIDER_URL` and `PHYSIX_AI_API_KEY`. The Gemini adapter constructs its own endpoint. Without provider credentials or if the provider fails, the API returns built-in guidance and the lab remains usable.

## Gemini Helium for a private adult-only demo

Add these settings to the git-ignored `physix-server/.env` and put the Google AI Studio API key in `PHYSIX_AI_API_KEY` in that same file.

```dotenv
PHYSIX_HOST=127.0.0.1
PHYSIX_AI_PROVIDER=gemini
PHYSIX_AI_MODEL=gemini-helium
```

Run `npm start` in `physix-server/`. Set `VITE_PHYSIX_API_URL=http://127.0.0.1:8787` in the frontend's `.env.local` and run `npm run dev` in `physix-platform/`. Check `http://127.0.0.1:8787/api/health` for `ai: "provider"` and `aiModel: "gemini-helium"`. Then ask one contextual question in each lab and check that a proposed change requires confirmation. The health endpoint reports configuration. A successful assistant response verifies that the key works.

Use the project’s [AI Studio rate-limit dashboard](https://aistudio.google.com/rate-limit) to budget the demo. The full live smoke script makes six requests in quick succession. For a small quota, run the two browser checks individually and use the local stub for automated checks. Keep the demo local to an adult audience under the [Gemini API terms](https://aistudio.google.com/docs/terms).

## Testing the AI without a key

`node scripts/stub-openai.mjs 8790` starts a local stand-in for the Chat Completions endpoint. Point the server at it with `PHYSIX_AI_PROVIDER_URL=http://127.0.0.1:8790/v1/chat/completions PHYSIX_AI_API_KEY=stub`. Its answers quote the received context, and question markers select failures: `[fail]`, `[slow]`, `[delay=ms]`, `[suggest:lengthM=0.5]`, `[plain]`. The browser system scenarios (`npm run test:e2e:ai` in `physix-platform/`) use it. For the real model, run `node scripts/ai-live-smoke.mjs <base URL>` against a server that has the key.

## Data

`POST /api/feedback` appends to `<PHYSIX_DATA_DIR>/content-error-reports.json` using a temporary file plus atomic rename. In the Cloudflare Worker the same collection is stored in an optional Workers KV namespace (`FEEDBACK_KV`, `src/kvStore.js`); without it `/api/feedback` returns 503. Accounts, password reset tokens and cloud history remain **Release 2 design only** — they are not implemented and are not current core scope.

## Boundaries

- The backend never computes physics values and never changes simulation state. A `suggestedAction` is only a proposal from the allow-list; the browser revalidates it and applies it after the learner's confirmation.
- The SPA remains fully usable with this service offline; the built-in step guidance is authoritative for the lab workflow.
- CORS accepts only `PHYSIX_ALLOWED_ORIGINS` (default: localhost/127.0.0.1 on port 5173). A bare hostname is treated as `https://<host>`.
- Responses send `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Vary: Origin` and `Cache-Control: no-store`. On `SIGTERM` the server stops accepting connections and finishes open requests.
