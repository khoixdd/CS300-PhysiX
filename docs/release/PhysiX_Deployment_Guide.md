# PhysiX MVP deployment guide (Cloudflare Workers)

| | |
| --- | --- |
| Jira | [SCRUM-34](https://physix.atlassian.net/browse/SCRUM-34) · Sprint 5 · due 2026-12-09 |
| Configuration | [`wrangler.jsonc`](../../wrangler.jsonc) (repository root) |
| Worker entry | [`physix-server/src/worker.js`](../../physix-server/src/worker.js) → shared API handler [`physix-server/src/app.js`](../../physix-server/src/app.js) |
| Smoke test | `physix-platform/scripts/smoke/deployment-smoke.mjs` (`npm run smoke:deploy`) |
| Release notes | [mvp-1.0 release notes](mvp-1.0-release-notes.md) |

PhysiX is deployed as **one Cloudflare Worker** from the deployer's own computer with the Wrangler CLI. It needs no Git integration, no repository-owner permissions and no build server. Steps that need an account, a secret or a public action are marked **[owner action]**.

## 1. What gets deployed

```text
Browser (student / teacher)
  │  HTTPS 443, one origin: https://physix.<account>.workers.dev
  │
  ├── /, /assets/*  ──► Workers Static Assets (physix-platform/dist)
  │                     served by the Cloudflare location nearest the visitor;
  │                     the Worker script does not run; free and unlimited
  │
  └── /api/*        ──► Worker "physix" (physix-server/src/worker.js → app.js)
                        placed near aws:us-east-1; health, AI proxy, feedback
                           │  HTTPS 443, key only in the Authorization header
                           └──► OpenAI Chat Completions API (gpt-4o-mini)
```

- **No cold start.** Static assets come from the edge cache. The API runs in V8 isolates, which have no container to wake up, unlike the free Render or Vercel Node instances.
- **The lab does not depend on the API.** Physics, rendering, Guided validation, measurements and records run in the browser. If the API is slow, rate-limited or unavailable, the assistant shows built-in guidance.
- **Same origin.**
  - The page and the API share one host, so production needs no CORS.
  - The SPA is built in the `cloudflare` Vite mode, where `VITE_PHYSIX_API_URL=same-origin` comes from the committed, secret-free [`physix-platform/.env.cloudflare`](../../physix-platform/.env.cloudflare).
  - The browser therefore calls `/api/...` on its own host.
- **Secrets stay on the server.** The OpenAI key is a Worker secret (`wrangler secret put`). It is not in `wrangler.jsonc`, in any `VITE_*` variable or in the bundle. The build script refuses to deploy a bundle that contains a key pattern, the key variable name or the OpenAI endpoint.
- **One implementation for every runtime.** The API code in `physix-server/src/app.js` uses only web-standard `Request`/`Response`. The same handler runs in the Worker (production) and in Node (`npm start`, Docker, CI), and the node:test suite exercises both entries.

## 2. Prerequisites

| Item | Who | Notes |
| --- | --- | --- |
| Cloudflare account (Workers Free plan is enough) | **[owner action]** | <https://dash.cloudflare.com/sign-up>. The person who deploys owns it; no GitHub permissions are involved |
| Wrangler CLI 4.36 or later | deployer | Tested with 4.153.0. Install with `npm install -g wrangler@4.153.0`, or run commands through `npx wrangler@4.153.0` |
| Node.js 22.15.0 and a clean checkout of the release commit | deployer | `.nvmrc`; run `npm ci` once in `physix-platform/` |
| OpenAI API key with access to `gpt-4o-mini` | **[owner action]** | Typed only into the `wrangler secret put` prompt. Never paste it into a file, chat, issue or commit |

## 3. First deployment

All commands run from the repository root. `wrangler deploy` runs the build itself: `physix-server/scripts/build-cloudflare-assets.mjs` builds the SPA, adds `_headers` and checks the bundle for credentials.

```powershell
wrangler login                                      # [owner action] opens the browser once
wrangler deploy --dry-run                           # optional: build and validate without uploading
wrangler deploy --var "PHYSIX_RELEASE:$(git rev-parse HEAD)"
wrangler secret put PHYSIX_AI_API_KEY               # [owner action] paste the key at the prompt
```

1. On the first deploy, Wrangler may ask you to choose a `workers.dev` subdomain for the account. It then prints the public URL, `https://physix.<subdomain>.workers.dev`.
2. `wrangler secret put` stores the key encrypted and deploys a new version immediately. It needs no rebuild.
3. Open `https://physix.<subdomain>.workers.dev/api/health`. It should return:
   - `"status":"ok"` and `"ai":"provider"`;
   - `"aiModel":"gpt-4o-mini"`;
   - `"release":"<commit>"`.

   `"ai":"built-in"` means the secret is missing. The response header `cf-placement` shows where the API ran; a value near US East (for example `remote-IAD`) means the placement hint is active.
4. Run the smoke test (section 5).

**Placement:** on 2026-12-03 the first deployment showed that the Workers Free plan accepts `"placement": { "region": "aws:us-east-1" }`, with `cf-placement: remote-IAD`. If a future deployment rejects it, replace the line with `"placement": { "mode": "smart" }` and redeploy. Then confirm with the smoke test that `api-ai-assist` reports `source=provider`.

**Current deployment:** `https://physix.physix.workers.dev`, i.e. Worker `physix` on the account subdomain `physix`.

### Changing the `workers.dev` subdomain

The URL is `https://<worker name>.<account subdomain>.workers.dev`. The subdomain belongs to the whole Cloudflare account and is unique across all Cloudflare users. Wrangler 4 has no command to change it.

- **Dashboard (simplest):** go to **Workers & Pages → Overview**, find **Subdomain** in the account details, choose **Change** and enter a free name.
- **API:** the account must first release its current subdomain, then register the new one:
  - `DELETE /accounts/{account_id}/workers/subdomain`
  - `PUT /accounts/{account_id}/workers/subdomain` with `{"subdomain":"<name>"}`

  If the name is taken, the PUT fails with code `10031`. Re-register the old name immediately, or the Worker has no `workers.dev` URL.
- **Already taken (checked 2026-12-03):** `apcs`. The account was returned to `physix`.
- **Neutral address without the subdomain:** attach a custom domain (§6).

The Worker name is the other half of the URL. Changing `"name"` in `wrangler.jsonc` and deploying creates a **new** Worker, so its secret must be set again; afterwards delete the old Worker in the dashboard.

## 4. Configuration reference

### Worker configuration (`wrangler.jsonc`)

| Setting | Value | Purpose |
| --- | --- | --- |
| `main` | `./physix-server/src/worker.js` | Worker entry: `/api/*` → shared handler, everything else → static assets |
| `assets.directory` | `./physix-platform/dist` | The SPA built by `npm run build:cloudflare` |
| `assets.run_worker_first` | `["/api/*"]` | Only API paths execute the Worker; page and asset requests never count toward Worker limits |
| `assets.not_found_handling` | `single-page-application` | Unknown paths return the SPA (the app uses hash routing) |
| `placement.region` | `aws:us-east-1` | Runs the API near the OpenAI API, so OpenAI sees a supported region (see §8) |
| `ratelimits[AI_RATE_LIMITER]` | 20 requests / 60 s per browser tab | Keyed on Cloudflare's `CF-Connecting-IP` plus the anonymous `X-PhysiX-Client` tab id (a random UUID in `sessionStorage`). Requests without an id share one allowance per IP |
| `ratelimits[AI_IP_RATE_LIMITER]` | 120 requests / 60 s per IP | Ceiling per address, because the tab id can be forged (SAD 5.4, decided 03/Dec/2026) |
| `vars.PHYSIX_AI_PROVIDER_URL` | `https://api.openai.com/v1/chat/completions` | OpenAI Chat Completions endpoint |
| `vars.PHYSIX_AI_MODEL` | `gpt-4o-mini` | Model approved in SAD 5.4 |
| `vars.PHYSIX_AI_TIMEOUT_MS` | `15000` | Provider timeout; built-in guidance is used after it expires |
| `vars.PHYSIX_ALLOWED_ORIGINS` | `http://localhost:5173,…` | CORS only for a local Vite dev server calling `wrangler dev`; production is same-origin |
| `kv_namespaces[FEEDBACK_KV]` | *(commented out)* | Optional durable content-error reports (§6) |
| `observability.enabled` | `true` | Worker logs and traces in the Cloudflare dashboard |

### Secrets and per-deploy values

| Name | How to set it | Purpose |
| --- | --- | --- |
| `PHYSIX_AI_API_KEY` | `wrangler secret put PHYSIX_AI_API_KEY` | OpenAI key, used only in the server's `Authorization` header |
| `PHYSIX_RELEASE` | `wrangler deploy --var "PHYSIX_RELEASE:$(git rev-parse HEAD)"` | Deployed commit, reported on `/api/health` (not a secret) |

### Which values you must provide, and where they come from

Production needs **one** value from you: the OpenAI key. Everything else is already committed in `wrangler.jsonc` or `physix-platform/.env.cloudflare`, or is generated by the tools.

| Value | Needed for | Where it goes | How to get it |
| --- | --- | --- | --- |
| `PHYSIX_AI_API_KEY` | Production live AI (**required** for `ai: provider`) | Worker secret: `wrangler secret put PHYSIX_AI_API_KEY`. Not a file | OpenAI Platform: **Settings → API keys → Create new secret key** at <https://platform.openai.com/api-keys>. Give it a project that has billing/credit and access to `gpt-4o-mini`; a key restricted to **Model capabilities → Chat completions (`/v1/chat/completions`)** is enough. The key is shown once, so paste it straight into the prompt |
| `PHYSIX_AI_API_KEY` (local, optional) | `wrangler dev` with live AI | `.dev.vars` at the repository root (template `.dev.vars.example`; git-ignored) | Same key, or a separate development key |
| `PHYSIX_AI_PROVIDER_URL`, `PHYSIX_AI_API_KEY` (local, optional) | `npm start` in `physix-server/` with live AI | `physix-server/.env` (template `.env.example`; git-ignored; loaded automatically by `npm start`/`npm run dev` through `--env-file-if-exists`) | URL `https://api.openai.com/v1/chat/completions`; key as above |
| `VITE_PHYSIX_API_URL` (local, optional) | Vite dev server calling a local backend | `physix-platform/.env.development.local` (template `.env.dev.example`) | `http://localhost:8787`. It is public, never a secret |
| Wrangler login | Every `wrangler` command | Stored by `wrangler login` (OAuth) in your user profile | `wrangler login` opens the browser; check with `wrangler whoami` |
| `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` (optional) | Only for non-interactive deploys, e.g. a future GitHub Action | CI secrets or shell environment; never commit them | Token: **Cloudflare dashboard → My Profile → API Tokens → Create Token → "Edit Cloudflare Workers"** template. Account ID: **Workers & Pages → Overview**, or `wrangler whoami` |
| `FEEDBACK_KV` namespace id (optional) | Durable content-error reports | The commented `kv_namespaces` entry in `wrangler.jsonc` (an id, not a secret) | `wrangler kv namespace create FEEDBACK_KV` prints it |

Never put the OpenAI key in `wrangler.jsonc` `vars`, in any `VITE_*` variable, in a committed file, or in chat or issue text. If a key is ever exposed, revoke it on the OpenAI API keys page and set a new one with `wrangler secret put`.

### Static response headers

These come from [`physix-server/cloudflare/_headers`](../../physix-server/cloudflare/_headers), which the build copies into `dist/`. Cloudflare reads the file and does not serve it.

- `/assets/*`: `Cache-Control: public, max-age=31536000, immutable` (content-hashed Vite chunks)
- `/` and `/index.html`: `Cache-Control: no-cache`, so a new release takes effect on the next visit
- every path:
  - `Strict-Transport-Security: max-age=31536000`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `X-Frame-Options: SAMEORIGIN`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`

API responses set their own headers: `nosniff`, `no-referrer`, `Cache-Control: no-store` and `Vary: Origin`. HTTPS and certificates for `workers.dev` are provided by Cloudflare.

## 5. Verify the deployment (smoke test)

**Access-protected adult demo, 19 December 2026.** The production Worker uses Gemini Helium with the Google AI Studio key stored as `PHYSIX_AI_API_KEY`. Keep Cloudflare Access enabled for the approved adult reviewers. The OpenAI deployment details above describe the earlier setup.

CI checks the Access login redirects before and after deployment and verifies the active release and provider bindings through Wrangler. To check the redirects locally from the repository root, run `node physix-server/scripts/verify-worker-access.mjs https://physix.physix.workers.dev fragrant-sun-df65.cloudflareaccess.com`. For a live AI check, sign in with an approved reviewer account, check `/api/health` for `aiModel: "gemini-helium"`, and submit one question in each Guided lab. Reserve the anonymous smoke command below for deployments that allow anonymous access.

Run the smoke test from `physix-platform/` on any computer with the repository installed (`npm ci`):

```powershell
npm run smoke:deploy -- --app https://physix.<subdomain>.workers.dev --expect-ai provider --out ../docs/test/evidence/SCRUM-34/smoke-mvp-1.0.json
```

Use `--expect-ai built-in` when no key is configured yet.

| Check | Acceptance criterion |
| --- | --- |
| `api-https`, `app-https` | Public HTTPS URL. `workers.dev` answers plain `http://` without a redirect, but the `.dev` TLD is HSTS-preloaded in all major browsers, so browsers always use HTTPS. The check accepts either a redirect or a preloaded TLD, and reports the `Strict-Transport-Security` header (for custom domains) |
| `api-health`, `api-ai-mode` | API is healthy and reports provider mode (the key is configured server-side) without returning the key. Also records the release commit and `cf-placement` |
| `api-cors-other-origin` (`api-cors-app-origin` is skipped: same origin) | Foreign sites get no CORS permission |
| `api-ai-assist`, `api-ai-validation` | Assistant answers through the proxy (`source=provider`) with no state-changing actions; malformed requests are rejected |
| `api-no-secret-in-responses`, `bundle-no-secrets` | No key, key variable, bearer token or direct OpenAI endpoint in API responses or in any loaded JS bundle |
| `app-index`, `app-asset-caching` | SPA served with the caching policy above |
| `library-search` | Library search works |
| `launch-guided:simple-pendulum`, `launch-guided:ohms-law` | Each lab launches from the library (library → Explore → Start Guided) and draws its first 3D frame. Guided gating is active: **Run** is disabled until the settings match, and **Auto-wire** passes the circuit check |
| `open-lab-guard:*`, `open-lab-unlocked:*` | Open Lab stays locked before Guided completion and works once unlocked; an out-of-range pendulum length is refused with a message |
| `lab-usable-without-ai-service` | With every `/api` request blocked, the lab loads, the assistant shows built-in guidance and the controls respond |
| `no-page-errors`, `https-only-requests` | No uncaught errors; no mixed content |

For full functional regression against the deployment, run the Playwright suites with the deployed URL. Chrome is required; on a machine without Chrome, use the bundled Chromium by clearing `channel`.

```powershell
$env:PHYSIX_E2E_BASE_URL = 'https://physix.<subdomain>.workers.dev'; npx playwright test
```

Save the smoke-test JSON, the `/api/health` body and the E2E summary in [`docs/test/evidence/SCRUM-34/`](../test/evidence/SCRUM-34/README.md), and record the results in the release notes.

## 6. Updates, rollback, key rotation, logs

| Task | Command |
| --- | --- |
| Release a change | Merge to `main`: the **Deploy to Cloudflare** workflow deploys it automatically (see below). Manual fallback: check out the commit, then run `wrangler deploy --var "PHYSIX_RELEASE:$(git rev-parse HEAD)"` |
| List versions | `wrangler deployments list` |
| Roll back | `wrangler rollback` (previous version) or `wrangler rollback <version-id>` |
| Rotate the key | Revoke it in the OpenAI dashboard, then `wrangler secret put PHYSIX_AI_API_KEY` (takes effect immediately) |
| Disable live AI | `wrangler secret delete PHYSIX_AI_API_KEY` (the API then reports `ai: built-in`) |
| Live logs | `wrangler tail`, or **Workers & Pages → physix → Observability** in the dashboard |
| Durable feedback (optional) | `wrangler kv namespace create FEEDBACK_KV`, paste the id into the commented `kv_namespaces` entry, redeploy. `/api/health` then reports `storage: workers-kv` |
| Custom domain (optional) | Add a domain to the Cloudflare account, then **Workers & Pages → physix → Settings → Domains & Routes** |

Deploy only commits that passed CI and review. The deployed commit is visible on `/api/health`.

**Automatic deployment (`.github/workflows/deploy-cloudflare.yml`).** The workflow runs on every push to `main` (a merged pull request) and can also be started manually under **Actions → Deploy to Cloudflare → Run workflow**. It has three jobs:

1. **verify:** frontend lint and Vitest, plus the `physix-server` node:test suite. Nothing is deployed if any test fails.
2. **deploy:** `wrangler deploy --var PHYSIX_RELEASE:<commit>` on the `production` environment, then a wait until `/api/health` reports that commit.
3. **smoke:** the deployment smoke test against the live URL; the JSON result is uploaded as a run artifact.

The workflow needs two repository secrets:
- `CLOUDFLARE_API_TOKEN`: create it under **My Profile → API Tokens** from the **Edit Cloudflare Workers** template;
- `CLOUDFLARE_ACCOUNT_ID`: shown by `wrangler whoami`.

The OpenAI key is not a GitHub secret. It stays a Worker secret and survives every deployment. Runs never overlap (`concurrency`), and a failed run leaves the previous version live.

## 7. Local runs

| Purpose | Commands | URL |
| --- | --- | --- |
| Production Worker locally (same runtime, workerd) | `wrangler dev` (repository root). For a local key, put `PHYSIX_AI_API_KEY=…` in `.dev.vars`, which is git-ignored | http://127.0.0.1:8787 |
| Smoke-test the local Worker | `npm run smoke:deploy -- --app http://127.0.0.1:8787 --allow-http --expect-ai built-in` (in `physix-platform/`) | — |
| Frontend development | `npm run dev` in `physix-platform/`. To use the local Worker API, set `VITE_PHYSIX_API_URL=http://localhost:8787` | http://localhost:5173 |
| Node backend only | `npm start` in `physix-server/` (loads `physix-server/.env` if present) | http://localhost:8787 |
| Self-hosted container stack (no TLS) | `docker compose -f docker-compose.prod.yml up --build`, then `npm run smoke:deploy -- --app http://localhost --api http://localhost:8787 --allow-http` | http://localhost |

## 8. Known limitations and risks

- **OpenAI region checks.** OpenAI rejects API traffic from unsupported territories such as Hong Kong, and a Worker normally runs where the request arrives. The placement hint runs the API near `aws:us-east-1`. Cloudflare documents where the Worker *runs*, not the egress IP OpenAI sees, so verify `source=provider` with the smoke test after every deployment. A rejection only degrades the assistant to built-in guidance; the lab is unaffected.
- **Rate limiting is approximate.** The bindings count per Cloudflare location and are eventually consistent. Each browser tab gets 20 assistant requests per minute, and one public IP (for example a school computer room) gets at most 120 per minute. When a limit is reached, the assistant answers from built-in guidance.
- **Workers Free plan.**
  - 100,000 Worker requests per day; static asset requests are free and unlimited and do not count.
  - 10 ms CPU per request. The handler does little work, and waiting for OpenAI does not count as CPU time.
- **Feedback storage is off by default.** `/api/feedback` returns 503 until a KV namespace is bound (§6). The MVP UI does not submit reports yet.
- **Front-end AI wiring.** Connecting the in-lab assistant panel to `/api/ai/assist` is [SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94). Until it merges, the deployed panel shows built-in guidance, while the proxy itself is deployed and verified by `api-ai-assist`.
- **`workers.dev` URL.** The default address includes the account's subdomain. Use a custom domain if a neutral address is needed for the demonstration.
