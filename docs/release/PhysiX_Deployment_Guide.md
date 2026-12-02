# PhysiX MVP deployment guide (Render)

| | |
| --- | --- |
| Jira | [SCRUM-34](https://physix.atlassian.net/browse/SCRUM-34) · Sprint 5 · due 2026-12-09 |
| Configuration | [`render.yaml`](../../render.yaml) (Render Blueprint) |
| Smoke test | `physix-platform/scripts/smoke/deployment-smoke.mjs` (`npm run smoke:deploy`) |
| Release notes | [mvp-1.0 release notes](mvp-1.0-release-notes.md) |

This guide deploys PhysiX to Render as two services from one Blueprint and explains how to verify the result. Every step that needs an account, a secret or a public action is marked **[owner action]**.

## 1. What gets deployed

```text
Browser (student / teacher)
  │  HTTPS 443
  ├──► physix        Render Static Site (global CDN)
  │                  physix-platform/dist: SPA, 3D scenes, physics solvers, lab state
  │
  └──► physix-api    Render Web Service (Docker, Singapore)
                     physix-server: /api/health, /api/ai/assist, /api/feedback
                        │  HTTPS 443, key in the Authorization header only
                        └──► OpenAI Chat Completions API (gpt-4o-mini)
```

- **The lab does not depend on the API.** Physics, rendering, Guided validation, measurements and records all run in the browser. If the API is asleep, unreachable or rate-limited, the assistant falls back to built-in guidance.
- **Secrets stay on the server.** The OpenAI key is a `sync: false` variable on `physix-api`. It is not in the repository, in `render.yaml`, or in any `VITE_*` variable. The only public build variable is `VITE_PHYSIX_API_URL`, which holds the API's public URL.
- **The two services find each other automatically.** Each one publishes its `https://<name>.onrender.com` address as `RENDER_EXTERNAL_URL`, and `render.yaml` uses those to set `PHYSIX_ALLOWED_ORIGINS` (CORS) on the API and `VITE_PHYSIX_API_URL` on the site.

## 2. Prerequisites

| Item | Who | Notes |
| --- | --- | --- |
| Render account (free plan is enough) | **[owner action]** | <https://dashboard.render.com> |
| Render access to `khoixdd/CS300-PhysiX` | **[owner action]** — repository owner | Install the Render GitHub App for this repository, or connect the account that owns it |
| OpenAI API key with access to `gpt-4o-mini` | **[owner action]** | Entered in the Render dashboard only. Never paste it into a file, chat, issue or commit |
| The release commit merged to `main` | team | `render.yaml` deploys the `main` branch, and only commits whose GitHub checks pass (`autoDeployTrigger: checksPass`) |

## 3. First deployment

1. **[owner action]** In Render, select **New → Blueprint** and choose the `CS300-PhysiX` repository on branch `main`. Render reads `render.yaml` and lists `physix-api` and `physix`.
2. **[owner action]** When Render asks for `PHYSIX_AI_API_KEY`, paste the OpenAI key. Render asks for `sync: false` values only on this first creation. To add or rotate the key later, use **physix-api → Environment**.
3. Select **Apply**. Render builds the API image from `physix-server/Dockerfile` and builds the site with `npm ci && npm run build` (Node 22.15.0).
4. Record the two public URLs shown on the service pages. Render keeps `physix` and `physix-api` when they are free and adds a suffix otherwise. The cross-references in `render.yaml` follow whichever names Render assigns.
5. Open `https://<physix-api URL>/api/health`. It should return `"status":"ok"`, `"ai":"provider"`, `"aiModel":"gpt-4o-mini"` and the deployed commit as `"release"`. `"ai":"built-in"` means the key is missing.
6. Open the site URL and run the smoke test (section 5).

If Render cannot resolve a `RENDER_EXTERNAL_URL` reference, set the values manually and redeploy both services:

- on `physix-api`, set `PHYSIX_ALLOWED_ORIGINS=https://<site>.onrender.com`;
- on `physix`, set `VITE_PHYSIX_API_URL=https://<api>.onrender.com`.

A bare hostname also works; both sides add `https://`.

## 4. Configuration reference

### `physix-api` (server-side, private)

| Variable | Production value | Purpose |
| --- | --- | --- |
| `PORT` | `10000` | Render's default web port |
| `PHYSIX_ALLOWED_ORIGINS` | site URL (from Render) | CORS allow-list. Other origins get no CORS header |
| `PHYSIX_TRUST_PROXY` | `true` | Rate-limits per student (first `X-Forwarded-For` hop) instead of per Render proxy |
| `PHYSIX_DATA_DIR` | `/app/data` | Content-error reports. **Ephemeral on the free plan** (see limitations) |
| `PHYSIX_AI_PROVIDER_URL` | `https://api.openai.com/v1/chat/completions` | OpenAI Chat Completions endpoint |
| `PHYSIX_AI_MODEL` | `gpt-4o-mini` | Model approved in SAD 5.4 |
| `PHYSIX_AI_API_KEY` | *(secret, dashboard only)* | Sent only in the server's `Authorization` header |
| `PHYSIX_AI_TIMEOUT_MS` | `15000` | Provider timeout; built-in guidance is used after it expires |
| `PHYSIX_AI_RATE_MAX` / `PHYSIX_AI_RATE_WINDOW_MS` | `20` / `60000` | 20 assistant requests per minute per student |
| `RENDER_GIT_COMMIT` | set by Render | Reported as `release` on `/api/health` |

### `physix` (static site, public)

| Variable | Value | Purpose |
| --- | --- | --- |
| `NODE_VERSION` | `22.15.0` | Same Node version as development (`.nvmrc`) |
| `VITE_PHYSIX_API_URL` | API URL (from Render) | Compiled into the bundle, so it is public. Never put a credential in a `VITE_*` variable |

**Response headers (SAD 5.4):**
- `/assets/*`: `Cache-Control: public, max-age=31536000, immutable`
- `/` and `/index.html`: `no-cache`
- all paths: `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN` and `Permissions-Policy`

Render redirects HTTP to HTTPS and provides TLS certificates for `onrender.com`.

## 5. Verify the deployment (smoke test)

Run the smoke test from `physix-platform/` on any computer with the repository installed (`npm ci`):

```powershell
npm run smoke:deploy -- --app https://<site>.onrender.com --api https://<api>.onrender.com --expect-ai provider --out smoke-mvp-1.0.json
```

Use `--expect-ai built-in` when no key is configured yet.

| Check | Acceptance criterion |
| --- | --- |
| `api-https`, `app-https` | Public HTTPS URLs; `http://` redirects to `https://` |
| `api-health`, `api-ai-mode` | API is healthy and reports provider mode (the key is configured server-side) without returning the key. The check waits up to 3 min for a sleeping free instance |
| `api-cors-app-origin`, `api-cors-other-origin` | Only the deployed site may call the API from a browser |
| `api-ai-assist`, `api-ai-validation` | Assistant answers through the proxy (`source=provider`) with no state-changing actions; malformed requests are rejected |
| `api-no-secret-in-responses`, `bundle-no-secrets` | No key, key variable, bearer token or direct OpenAI endpoint in API responses or in any loaded JS bundle |
| `app-index`, `app-asset-caching` | SPA served; caching policy as above |
| `library-search` | Library search works |
| `launch-guided:simple-pendulum`, `launch-guided:ohms-law` | Each lab launches from the library (library → Explore → Start Guided) and draws its first 3D frame. Guided gating is active: **Run** is disabled until the settings match, and **Auto-wire** passes the circuit check |
| `open-lab-guard:*`, `open-lab-unlocked:*` | Open Lab stays locked before Guided completion and works once unlocked; an out-of-range pendulum length is refused with a message |
| `lab-usable-without-ai-service` | With every API request blocked, the lab loads, the assistant shows built-in guidance and the controls respond |
| `no-page-errors`, `https-only-requests` | No uncaught errors; no mixed content |

For full functional regression against the deployment, run the Playwright suites with the deployed URL. Chrome is required; on a machine without Chrome, use the bundled Chromium by clearing `channel`.

```powershell
$env:PHYSIX_E2E_BASE_URL = 'https://<site>.onrender.com'; npx playwright test
```

Save the smoke-test JSON and the E2E summary in `docs/test/evidence/SCRUM-34/` and record the results in the release notes.

## 6. Updates, rollback and key rotation

- **Release a change:** merge to `main`. Once its GitHub checks pass, Render redeploys only the services whose paths changed (`buildFilter`).
- **Roll back:** on the service page, open **Events**, pick an earlier deploy and select **Rollback**. Alternatively, revert the commit on `main`.
- **Rotate the key:** revoke it in the OpenAI dashboard, then set the new value on **physix-api → Environment** and save; the service restarts. No code change or site rebuild is needed.
- **Disable live AI:** delete `PHYSIX_AI_API_KEY`. The API reports `ai: built-in` and answers with built-in guidance.

## 7. Local production-like stack (no TLS)

```powershell
# from the repository root; Docker Desktop running
docker compose -f docker-compose.prod.yml up --build
# frontend http://localhost, API http://localhost:8787
cd physix-platform
npm run smoke:deploy -- --app http://localhost --api http://localhost:8787 --allow-http --expect-ai built-in
```

To try the provider locally, set `PHYSIX_AI_API_KEY` in your shell before `docker compose` runs. Compose reads it from the environment, and `.env` files are git-ignored.

## 8. Known limitations of the free deployment

- **Cold start of the API:** a free Render web service sleeps after 15 minutes without requests, and the first request then takes about 30–60 s while it wakes. The static site never sleeps, so the lab is unaffected; the assistant answers from built-in guidance until the API responds (15 s timeout). Open `/api/health` a few minutes before a demonstration.
- **No persistent disk:** `/app/data` (content-error reports) is lost when the free instance restarts or redeploys. The MVP UI does not submit reports yet. Durable storage needs a paid Render disk (SAD Decision K4 keeps the JSON-file store).
- **Front-end AI wiring:** connecting the in-lab assistant panel to `/api/ai/assist` is [SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94). Until it merges, the deployed panel shows built-in guidance only, and the backend URL is not yet compiled into the bundle (`bundle-no-secrets` reports "not compiled in"). The proxy itself is deployed and verified by `api-ai-assist`.
- **Single region:** the API runs in Singapore, so requests from Vietnam travel about 2,000 km; static assets come from Render's CDN.
