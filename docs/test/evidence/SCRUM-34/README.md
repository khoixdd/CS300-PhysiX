# SCRUM-34 deployment evidence

Store the results of verifying the public deployment here. The release notes in [`docs/release/mvp-1.0-release-notes.md`](../../../release/mvp-1.0-release-notes.md) link to these files.

| File | How to produce it (in `physix-platform/`) |
| --- | --- |
| `smoke-mvp-1.0.json` | `npm run smoke:deploy -- --app https://<site>.onrender.com --api https://<api>.onrender.com --expect-ai provider --out ../docs/test/evidence/SCRUM-34/smoke-mvp-1.0.json` |
| `e2e-deployed.txt` *(optional)* | `$env:PHYSIX_E2E_BASE_URL='https://<site>.onrender.com'; npx playwright test 2>&1 \| Out-File ../docs/test/evidence/SCRUM-34/e2e-deployed.txt` |
| `health-mvp-1.0.json` | The body of `https://<api>.onrender.com/api/health`, which shows `ai`, `aiModel` and the deployed `release` commit |

Record only results that were actually produced against the deployed URLs. Never paste API keys, dashboard screenshots that show secrets, or `.env` contents into this folder.
