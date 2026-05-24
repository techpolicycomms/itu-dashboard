# ITU Dashboard — viewer-app

React + Vite SPA for dual-view ITU analytics:

| Tab | Component | Data source |
|-----|-----------|-------------|
| ITU Transformation M&E | `TransformationDashboard.jsx` | Embedded initiative roster |
| UN80 WP15 Research | `Un80Dashboard.jsx` | `public/un80-data.json` (built from `data/`) |

**Upstream UN80 source:** [un80-wp15-research](https://github.com/techpolicycomms/un80-wp15-research) · [Live dashboard](https://techpolicycomms.github.io/un80-wp15-research/)

## Quick start

```bash
npm install
npm run build:un80   # regenerate UN80 bundle from data/
npm run dev          # http://localhost:5173
```

Password gate: see `src/ProtectedApp.jsx` (internal demo).

## UN80 data pipeline

Source files in `data/` mirror the [un80-wp15-research schema](https://github.com/techpolicycomms/un80-wp15-research/tree/main/data):

- `ict-spend-baseline.json` — Action 61 ICT spend baseline
- `tap-use-cases.yaml` — Action 62 TAP portfolio
- `action-tracker.yaml` — Phase tracker for Actions 61 & 62
- `overlap-signals.yaml` — Duplication / interop signals
- `entities.yaml` — Participating entity roster
- `social-signals.yaml`, `un-agencies-social.yaml` — Monitor metadata
- `schemas/ict-spend-baseline.schema.json` — JSON Schema validation

Build script `scripts/build-un80-data.mjs` bundles these into `public/un80-data.json` (runs automatically via `prebuild`).

```bash
npm run build:un80
```

## Recharts views (UN80 tab)

1. **ICT spend baseline** — Action 61 priority category mix (donut)
2. **TAP portfolio** — Endorsed use-case maturity (bar)
3. **Entity coverage** — Expenditure coverage vs gap (pie)

## Deploy (Vercel)

| Setting | Value |
|---------|-------|
| Root directory | `viewer-app` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` |

`vercel.json` in this folder configures SPA rewrites for client-side routing.
