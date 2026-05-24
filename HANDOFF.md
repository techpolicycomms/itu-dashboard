# Deploy handoff — itu-dashboard bootstrap

| Field | Value |
|-------|-------|
| **agent_id** | fb191f6f-80b6-47ed-b4f0-cd0a69213506 |
| **branch** | `cursor/bootstrap-itu-dashboard-055f` |
| **PR** | https://github.com/techpolicycomms/itu-dashboard/pull/2 |

## Done

- [x] Replaced Vite skeleton `viewer-app/README.md` with project docs (data pipeline, Recharts views, Vercel settings)
- [x] UN80 data schema ported in `viewer-app/data/` (baseline, TAP, tracker, overlap, entities, social monitor)
- [x] `build-un80-data.mjs` bundles all sources → `public/un80-data.json` (now includes `entities`)
- [x] 3 Recharts views in `Un80Dashboard.jsx`:
  1. **ICT spend baseline** — Action 61 category bar chart (priority-colored)
  2. **TAP portfolio** — maturity bar chart
  3. **Entity coverage** — expenditure reporting donut
- [x] Upstream links to [UN80 WP15 Research Hub](https://techpolicycomms.github.io/un80-wp15-research/) + GitHub source
- [x] `vercel.json` SPA rewrites + page title fix
- [x] Lint clean, `npm run build` passes
- [x] Local smoke: preview server returns HTTP 200 for `/` and `/un80-data.json`

## Deploy URL

**Pending Vercel preview** — no `VERCEL_TOKEN` in agent environment. After PR merge/push, connect repo in Vercel (root: `viewer-app`) or add token for CLI deploy.

Local smoke URL: `http://127.0.0.1:4173` (preview server)

## Blocked

- **Vercel preview deploy**: CLI requires interactive OAuth; no project token available in cloud agent env. Mitigation: link Vercel GitHub integration to `techpolicycomms/itu-dashboard` with root directory `viewer-app`.

## Next agent task

1. Connect Vercel project (or inject `VERCEL_TOKEN`) and attach preview URL to PR
2. Render `tracker.actions` phase timeline in UN80 tab
3. Surface `social-signals.yaml` content (currently count-only in bundle)
4. Add missing `data/secondary-sources/*.yaml` referenced by overlap signals
5. Optional: Lighthouse snapshot on preview URL when deploy is live
