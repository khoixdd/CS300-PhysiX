# SCRUM-103 automated testing evidence · 27 December 2026

This directory accompanies the PA5(c.4) review copy, version 0.8. The tested source was [4bc5508](https://github.com/khoixdd/CS300-PhysiX/commit/4bc5508e3cf4e35979b41ce1dcc536c81c4f57d9). The Git revision that publishes this evidence is a separate documentation revision. All recorded test verdicts refer to the tested source.

## Review the evidence

From the repository root, run the following read-only check with Node.js 22.15.0.

```sh
node docs/test/evidence/SCRUM-103-2026-12-27/verify.mjs
```

The command reconciles the recorded unit cases, coverage counts, UC mappings, scenario verdicts and original PA4 references. A zero exit means the records agree. This check does not execute the product or grant approval.

| Evidence | What to review |
| --- | --- |
| [Build and tools](audit/baseline.json) | Source, package trees, environment, PA4 workbook digest and reporting scope |
| [Unit results](unit.json) | Ten agents, source paths, 444 case verdicts and per-package coverage |
| [First system run](system-first.json) · [Full repeat](system-repeat.json) | Independent browser V8 coverage. The initial AI-S5 setup click timed out. The unchanged scenario passed on the complete repeat. |
| [Execution ledger](audit/executions.json) | 42 regular Playwright tests including one intentional skip, five local provider-stub tests, seven HTTP checks and seven supplementary checks |
| [Use cases](audit/use-cases.json) · [Behavior groups](audit/groups.json) · [Features](audit/features.json) | 25 units, 178 links, 109 distinct UC-linked groups. Aliases and historical deployment checks remain visible. |
| [PA4 references](audit/case-crosswalk.json) | 129 related case IDs and original worksheet row numbers. No workbook status was changed. |
| [Language checks](extra/check-f34.mjs) · [Workflow checks](extra/check-guards.mjs) | Original supplemental scripts and [observations](extra/observations/) for both Pendulum modes and Ohm’s Law |

Keep the Word report on the team Drive. Attach both the DOCX and the evidence ZIP to [SCRUM-103](https://physix.atlassian.net/browse/SCRUM-103) in Jira. For working relative links, extract the ZIP and open its copy of the report beside the evidence directory. The archive also includes complete coverage exports, first-run and repeat logs, screenshots, original test sources and a separate unmerged agent patch. The patch trial with 445 passing cases is outside this baseline.

## P24 remains open

[The saved session](extra/observations/P24.json) shows 10° on both trials 5 and 6. The prescribed last angle is 5°. The assessment accepted the submission and granted a new unlock. Huy and Bảo should review the angle rule and retest both a valid and invalid comparison, reload and prior-unlock retention. Preserve the result of this run when adding a new retest record.

## Reproduce on the tested source

Use a disposable checkout of the tested SHA, Node.js 22.15.0, the committed lockfile and a Chromium browser. Keep the PA3 registry Markdown in its repository location. In `physix-platform`, run `npm ci`, `npm run build`, `npm run lint`, and `npm run test:unit`. Save the unit output before repeating. Select the installed browser with `PHYSIX_E2E_CHANNEL` and run `npm run coverage:system`. The local AI stage uses a deterministic provider stub. Run `npm test` separately in `physix-server` for the HTTP checks.

For the supplemental checks, copy the two files under `extra/` from the publishing revision into a temporary directory **outside the repository**. The scripts write observations beside themselves. Use the normal production build of the tested version and start its preview in `physix-platform`.

```sh
npm run preview -- --host 127.0.0.1 --port 4189 --strictPort
```

In another terminal in `physix-platform`, replace the example paths with the two copied files.

```sh
node --test /path/to/check-f34.mjs
node --test /path/to/check-guards.mjs
```

On 4bc5508 the second command exited nonzero because P24 detected the invalid unlock. Confirm the assertion message before attributing a failure to that defect. Supplemental runs do not contribute to the browser coverage numerator. Use a new dated evidence directory for any changed application.

## Archive identity

| SCRUM-103 attachment | SHA-256 |
| --- | --- |
| PhysiX_Automated_Testing_Report.docx | `ebf3db13b0347643a56cbeafcbbeee4f665351814b8fcd9a0970e79304fa024d` |
| PhysiX_SCRUM-103_Evidence.zip | `b7ff5631f53687b0471c031e88a9139309cf18af36bc165b6a8397b45543940c` |

Use the original Word file and ZIP to compare hashes. Conversion to Google Docs or resaving in Word produces different bytes.
