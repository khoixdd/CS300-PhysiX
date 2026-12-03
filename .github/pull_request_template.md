## 📋 Pull Request Overview

### 🔗 Jira Ticket
- Ticket: `[SCRUM-XXX]`
- Link: `https://...`

### 🏷️ Change Category
- [ ] 🚀 Feature (`feat`)
- [ ] 🐛 Bugfix (`fix`)
- [ ] 🔬 Physics Simulation / Solver (`sim`)
- [ ] 🎨 3D Rendering & UI/UX (`render` / `ui`)
- [ ] 🧪 Tests & Quality Assurance (`test`)
- [ ] ⚙️ CI/CD & Build Configuration (`ci`)
- [ ] 📝 Documentation (`docs`)

---

## 📝 Summary of Changes
- 
- 

---

## 🏛️ Subsystems Impacted
- [ ] `src/simulation-core/` (Authoritative pure TypeScript solvers, fixed timestep, parameter bounds)
- [ ] `src/experiments/` (Experiment registry, definitions, guided steps, faults)
- [ ] `src/rendering/` (Three.js / React Three Fiber scenes, lighting, instruments, wiring)
- [ ] `src/features/` (Workspace controls, AI assistant sidebar, worksheet, catalog)
- [ ] `src/store/` (Application state, session storage, telemetry)
- [ ] `src/content/` (Bilingual localization, curriculum schemas)
- [ ] `physix-server/` (AI proxy, Worker and Node entries, content-error store)
- [ ] Deployment (`wrangler.jsonc`, Dockerfiles, `.github/workflows/`)
- [ ] `.github/` (Workflows, issue templates, Docker)

---

## ✅ Quality Gates & Verification Checklist
- [ ] Code formatting verified: `npm run format:check`
- [ ] Static analysis passed: `npm run lint` (0 errors, 0 warnings)
- [ ] TypeScript compilation & bundle build verified: `npm run build`
- [ ] Scientific & integration tests passed: `npm run test` (Vitest suites)
- [ ] Backend tests passed when `physix-server/` changed: `npm test` in `physix-server/`
- [ ] No secrets committed (keys only as Worker secrets or CI secrets; `VITE_*` values are public)
- [ ] Authoritative pure TS solver boundary preserved (no Three.js/React in simulation-core)
- [ ] Bilingual text (VI / EN) provided for all user-facing strings
- [ ] Clean git history without unnecessary merge artifacts
