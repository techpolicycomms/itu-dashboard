# ITU Dashboard

Dual-view analytics dashboard for ITU internal use:

- **ITU Transformation M&E** — 46-initiative programme tracker (existing)
- **UN80 WP15 Research** — ICT consolidation & TAP metrics ported from [un80-wp15-research](https://github.com/techpolicycomms/un80-wp15-research)

## Setup

```bash
./setup.sh
cd viewer-app
npm run build:un80   # refresh UN80 JSON from data/
npm run dev
```

Password gate: see `ProtectedApp.jsx` (internal demo).

## UN80 data sync

Source files live in `viewer-app/data/` (copied from un80-wp15-research). Regenerate the bundle:

```bash
cd viewer-app
npm run build:un80
```

Output: `public/un80-data.json`

Upstream dashboard: https://techpolicycomms.github.io/un80-wp15-research/

## Deploy

Vercel-ready — set root to `viewer-app`, build command `npm run build`, output `dist`.
