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

`POST /api/ai/assist` accepts `{ experimentId, stepIndex, question, verifiedStateSummary? }`. The question holds 1–500 characters, and `verifiedStateSummary` at most 16 KB as UTF-8 JSON. The endpoint strips PII and applies two rate limits:

- 20 requests/minute per browser tab, identified by the client IP plus the anonymous `X-PhysiX-Client` header (a random UUID the browser keeps in `sessionStorage`; no personal data);
- at most 120 requests/minute per IP (`PHYSIX_AI_RATE_MAX`, `PHYSIX_AI_IP_RATE_MAX`).

Behind a hosting proxy, set `PHYSIX_TRUST_PROXY=true` so that the first `X-Forwarded-For` hop is used as the client IP; otherwise the header is ignored. The endpoint calls an OpenAI-compatible provider only when `PHYSIX_AI_PROVIDER_URL` and `PHYSIX_AI_API_KEY` are set. Otherwise it returns deterministic built-in guidance with `source: "built-in"`. Provider failure degrades to the same guidance; the laboratory never depends on network availability.

## Data

`POST /api/feedback` appends to `<PHYSIX_DATA_DIR>/content-error-reports.json` using a temporary file plus atomic rename. In the Cloudflare Worker the same collection is stored in an optional Workers KV namespace (`FEEDBACK_KV`, `src/kvStore.js`); without it `/api/feedback` returns 503. Accounts, password reset tokens and cloud history remain **Release 2 design only** — they are not implemented and are not current core scope.

## Boundaries

- The backend never computes physics values and never returns a `SuggestedAction` that changes simulation state.
- The SPA remains fully usable with this service offline; the built-in step guidance is authoritative for the lab workflow.
- CORS accepts only `PHYSIX_ALLOWED_ORIGINS` (default: localhost/127.0.0.1 on port 5173). A bare hostname is treated as `https://<host>`.
- Responses send `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Vary: Origin` and `Cache-Control: no-store`. On `SIGTERM` the server stops accepting connections and finishes open requests.
