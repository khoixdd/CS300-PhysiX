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

**If `wrangler deploy` rejects `"placement": { "region": … }`** (placement hints are newer than Smart Placement, and their plan availability is not documented), replace the line with `"placement": { "mode": "smart" }` and redeploy. Then confirm with the smoke test that `api-ai-assist` reports `source=provider`.

## 4. Configuration reference

### Worker configuration (`wrangler.jsonc`)

| Setting | Value | Purpose |
| --- | --- | --- |
| `main` | `./physix-server/src/worker.js` | Worker entry: `/api/*` → shared handler, everything else → static assets |
| `assets.directory` | `./physix-platform/dist` | The SPA built by `npm run build:cloudflare` |
| `assets.run_worker_first` | `["/api/*"]` | Only API paths execute the Worker; page and asset requests never count toward Worker limits |
| `assets.not_found_handling` | `single-page-application` | Unknown paths return the SPA (the app uses hash routing) |
| `placement.region` | `aws:us-east-1` | Runs the API near the OpenAI API, so OpenAI sees a supported region (see §8) |
| `ratelimits[AI_RATE_LIMITER]` | 20 requests / 60 s per key | SAD 5.4 limit, keyed on Cloudflare's `CF-Connecting-IP` |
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

### Static response headers

These come from [`physix-server/cloudflare/_headers`](../../physix-server/cloudflare/_headers), which the build copies into `dist/`. Cloudflare reads the file and does not serve it.

- `/assets/*`: `Cache-Control: public, max-age=31536000, immutable` (content-hashed Vite chunks)
- `/` and `/index.html`: `Cache-Control: no-cache`, so a new release takes effect on the next visit
- every path:
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `X-Frame-Options: SAMEORIGIN`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`

API responses set their own headers: `nosniff`, `no-referrer`, `Cache-Control: no-store` and `Vary: Origin`. HTTPS and certificates for `workers.dev` are provided by Cloudflare.

## 5. Verify the deployment (smoke test)

Run the smoke test from `physix-platform/` on any computer with the repository installed (`npm ci`):

```powershell
npm run smoke:deploy -- --app https://physix.<subdomain>.workers.dev --expect-ai provider --out ../docs/test/evidence/SCRUM-34/smoke-mvp-1.0.json
```

Use `--expect-ai built-in` when no key is configured yet.

| Check | Acceptance criterion |
| --- | --- |
| `api-https`, `app-https` | Public HTTPS URL; `http://` redirects to `https://` |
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
| Release a change | Check out the commit, then `wrangler deploy --var "PHYSIX_RELEASE:$(git rev-parse HEAD)"` |
| List versions | `wrangler deployments list` |
| Roll back | `wrangler rollback` (previous version) or `wrangler rollback <version-id>` |
| Rotate the key | Revoke it in the OpenAI dashboard, then `wrangler secret put PHYSIX_AI_API_KEY` (takes effect immediately) |
| Disable live AI | `wrangler secret delete PHYSIX_AI_API_KEY` (the API then reports `ai: built-in`) |
| Live logs | `wrangler tail`, or **Workers & Pages → physix → Observability** in the dashboard |
| Durable feedback (optional) | `wrangler kv namespace create FEEDBACK_KV`, paste the id into the commented `kv_namespaces` entry, redeploy. `/api/health` then reports `storage: workers-kv` |
| Custom domain (optional) | Add a domain to the Cloudflare account, then **Workers & Pages → physix → Settings → Domains & Routes** |

Deploy only commits that passed CI and review. The deployed commit is visible on `/api/health`.

Automating `wrangler deploy` from GitHub Actions would need a `CLOUDFLARE_API_TOKEN` repository secret, which requires repository-admin access. It is optional and not set up.

## 7. Local runs

| Purpose | Commands | URL |
| --- | --- | --- |
| Production Worker locally (same runtime, workerd) | `wrangler dev` (repository root). For a local key, put `PHYSIX_AI_API_KEY=…` in `.dev.vars`, which is git-ignored | http://127.0.0.1:8787 |
| Smoke-test the local Worker | `npm run smoke:deploy -- --app http://127.0.0.1:8787 --allow-http --expect-ai built-in` (in `physix-platform/`) | — |
| Frontend development | `npm run dev` in `physix-platform/`. To use the local Worker API, set `VITE_PHYSIX_API_URL=http://localhost:8787` | http://localhost:5173 |
| Node backend only | `npm start` in `physix-server/` | http://localhost:8787 |
| Self-hosted container stack (no TLS) | `docker compose -f docker-compose.prod.yml up --build`, then `npm run smoke:deploy -- --app http://localhost --api http://localhost:8787 --allow-http` | http://localhost |

## 8. Known limitations and risks

- **OpenAI region checks.** OpenAI rejects API traffic from unsupported territories such as Hong Kong, and a Worker normally runs where the request arrives. The placement hint runs the API near `aws:us-east-1`. Cloudflare documents where the Worker *runs*, not the egress IP OpenAI sees, so verify `source=provider` with the smoke test after every deployment. A rejection only degrades the assistant to built-in guidance; the lab is unaffected.
- **Rate limiting is approximate and per IP.** The binding counts per Cloudflare location and is eventually consistent. A school computer room usually shares one public IP, so a whole class shares the 20 requests/minute limit, and further questions fall back to built-in guidance. **[NEEDS-VERIFICATION]** Agree whether to key the limit on a per-browser identifier (SCRUM-94) or raise it.
- **Workers Free plan.**
  - 100,000 Worker requests per day; static asset requests are free and unlimited and do not count.
  - 10 ms CPU per request. The handler does little work, and waiting for OpenAI does not count as CPU time.
- **Feedback storage is off by default.** `/api/feedback` returns 503 until a KV namespace is bound (§6). The MVP UI does not submit reports yet.
- **Front-end AI wiring.** Connecting the in-lab assistant panel to `/api/ai/assist` is [SCRUM-94](https://physix.atlassian.net/browse/SCRUM-94). Until it merges, the deployed panel shows built-in guidance, while the proxy itself is deployed and verified by `api-ai-assist`.
- **`workers.dev` URL.** The default address includes the account's subdomain. Use a custom domain if a neutral address is needed for the demonstration.
