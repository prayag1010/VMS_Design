# Kridanex VMS — UI handoff

This repository is the desktop-first UI prototype for Kridanex, a volunteer-management system for large sporting events. It is intended as the visual and interaction reference for implementation; it does not include a backend, authentication, or production data integration.

## Start here

```bash
npm install
npm run dev
```

The development server uses port `8443` by default. Run the pre-handoff checks with:

```bash
npm run check
```

## Handoff guide

See [docs/DEVELOPER-HANDOFF.md](docs/DEVELOPER-HANDOFF.md) for the full screen inventory, design tokens, responsive expectations, interaction map, data contract guidance, and implementation acceptance criteria.

## Project map

- `src/App.tsx` — app shell, navigation, dashboard, and screen selection.
- `src/components/shared.tsx` — reusable cards, tables, buttons, badges, filters, and pagination.
- `src/screens/` — module-specific prototype screens.
- `src/imports/pasted_text/dashboard-design.md` — original UX specification.

## Scope boundary

The current data, user details, status values, charts, uploads, exports, notifications, and payment controls are presentational examples unless the relevant screen implements a local UI state. Backend behavior, permissions, validation rules, file constraints, and integrations must be confirmed before production development.
