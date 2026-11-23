# PhysiX API (custom backend)

Small Node.js 22 service that keeps private AI credentials and writable data off the browser. It replaces the rejected Supabase/BaaS direction (SAD Decision K4) and has **no third-party dependencies** — it uses only Node built-in modules.

## Run

```powershell
cd physix-server
npm test       # node:test suite
npm start      # http://localhost:8787
```

Copy `.env.example` to your shell environment (or a local `.env` loaded by your process manager) before starting. Never commit real keys.

## Endpoints

| Method | Route | Purpose |
| :-- | :-- | :-- |
| `GET` | `/api/health` | Liveness and storage mode |
| `POST` | `/api/ai/assist` | Contextual Level 2 assistant proxy (advisory only, no state mutations) |
| `POST` | `/api/feedback` | Record a content error report as `R-YYYY-NNNN` |
| `GET` | `/api/feedback/:id` | Read one stored report |

`POST /api/ai/assist` accepts `{ experimentId, stepIndex, question, verifiedStateSummary? }`. It strips PII, enforces 20 requests/minute per client IP, and calls an OpenAI-compatible provider only when `PHYSIX_AI_PROVIDER_URL` and `PHYSIX_AI_API_KEY` are set. Otherwise it returns deterministic built-in guidance with `source: "built-in"`. Provider failure degrades to the same guidance; the laboratory never depends on network availability.

## Data

`POST /api/feedback` appends to `<PHYSIX_DATA_DIR>/content-error-reports.json` using a temporary file plus atomic rename. Accounts, password reset tokens and cloud history remain **Release 2 design only** — they are not implemented and are not current core scope.

## Boundaries

- The backend never computes physics values and never returns a `SuggestedAction` that changes simulation state.
- The SPA remains fully usable with this service offline; the built-in step guidance is authoritative for the lab workflow.
- CORS accepts only `PHYSIX_ALLOWED_ORIGINS` (default: localhost/127.0.0.1 on port 5173).
