# Kridanex VMS — developer handoff

## Purpose and scope

This is the approved UI reference for a desktop-first Volunteer Management System. Treat the existing prototype as the source of truth for hierarchy, visual style, component treatment, and the navigation model. Treat all displayed names, metrics, dates, status counts, and charts as sample content until product supplies live contracts.

The original screen-by-screen UX brief is preserved in `src/imports/pasted_text/dashboard-design.md`.

## Run and verify

```bash
npm install
npm run dev
npm run check
```

`npm run check` runs TypeScript validation and the production build. The project has no API configuration or test suite yet; add these alongside the chosen backend rather than guessing endpoints or credentials.

## Design foundations

| Token | Value | Use |
| --- | --- | --- |
| Primary | `#1E194D` | App shell, primary actions, headings |
| Accent | `#F59B3A` | Active navigation, secondary emphasis, alerts |
| Canvas | `#F5F6FA` | Page background and zebra rows |
| Surface | `#FFFFFF` | Cards, tables, panels |
| Heading font | Poppins, 600/700 | Page/module titles and emphasis |
| Body font | Nunito, 400/600 | Forms, tables, helper text |
| Sidebar | 240px fixed | Primary navigation |
| Header | 64px fixed | Breadcrumb, global controls |
| Grid | 8px base unit | Spacing scale |
| Card radius | 8px | All surface cards |
| Button radius | 4px | Primary, accent, and ghost buttons |

Use initials-only avatars. Do not introduce human photos, gradients, stock imagery, or a third font. A status must have visible text as well as color.

## Screen inventory

| Module | Screens |
| --- | --- |
| Dashboard | Dashboard overview |
| Volunteer Management | All Volunteers, Add Volunteer, Bulk Import, Bulk Import Documents, Advanced Search, Verification Queue |
| Event Management | Event List, Add Event, Event Calendar, Advanced Search, Reports |
| Requirement Planning | Requirement Plans |
| Assignment Management | Dashboard, Assignments, Offer Tracking, Reports |
| Shift Roster | All Events Roster, Dashboard, Batches, Grid, Reports |
| Attendance | Flow, Dashboard, Sessions, Self Check-in, Live Check-in/out, Supervisor Marking, List, Reports |
| Payment & Rewards | Stipend Rules, Allowance Types/Rules, Payout Batches, History, TDS Certificates, Gateway Settings |
| Communications | Send Messages, Sent Messages |
| Reports & Analytics | Event-wise volunteer attendance |
| Administration | Users, Master Data, Roles, Permissions, Role Permissions |
| Help & Support | Help Centre, User Flows, User Manual |

All screens above are already reachable via the prototype sidebar and have a matching title and breadcrumb.

## Interaction reference

Implemented prototype interactions that should be retained:

- Sidebar parent sections expand/collapse; child selections update the active screen, title, breadcrumb, and active-nav treatment.
- Data tables support the UI patterns present in the shared component: sorting, selection, bulk-action treatment, pagination, and row click where supplied.
- Add Volunteer and Add Event use multi-step progression with Back and Next controls and a review state.
- Bulk Import exposes its validation result state after file validation.
- Verification Queue, Event List, Requirement Plans, Roster, and other list views open their detail panels/dialogs when a row/card is selected.
- Calendar, attendance, communications, and roster views include local state transitions for their switches, selections, or workflow steps.

Controls with no local behavior are visual handoff cues, not production-ready commands. Before implementing, define their action, permission, success/error feedback, confirmation requirement, and post-action refresh behavior. This includes global search, notifications, dashboard CTA buttons, exports, downloads, gateway actions, payment approvals, and any destructive action.

## Component and state expectations

| Pattern | Required states |
| --- | --- |
| Table/list | Loading, populated, empty, error, pagination, selected rows, permission-restricted action |
| Form/stepper | Default, focused, required/invalid, saving, saved, server error, unsaved-change warning |
| Upload | Idle, drag-over, validating/uploading, per-file error, complete, retry/remove |
| Modal/detail panel | Open, close via control/Escape/backdrop where appropriate, loading, action pending, error |
| Status badge | Text label plus non-color cue; map all API statuses before build |
| Charts/KPIs | Loading skeleton, no-data state, tooltip/accessibility label, date/filter context |
| Destructive/financial action | Permission check, confirmation, pending state, success/error toast, audit event |

## Responsive and accessibility requirements

The supplied design is desktop-first at 1440px. Preserve the fixed shell and table density on desktop. Before development is accepted, agree the mobile behavior for the sidebar, header search, multi-column cards, wide tables, calendar, and roster grid; it is not specified in the prototype.

Implement semantic controls and keyboard access for all custom buttons, menus, dialogs, filters, table selection, and steppers. Keep visible focus states, sufficient contrast, labels for icon-only controls, and text equivalents for charts/status colors.

## Data and integration contract needed from product/backend

Do not build against hard-coded demo objects. Obtain or define:

1. Authentication method, session lifecycle, roles, and action-level permission matrix.
2. API resources for volunteers, events, requirements, assignments, rosters, attendance, payments, messages, users, and reporting.
3. Server-side filtering, sorting, pagination, search, export, and time-zone conventions.
4. Canonical status enums and allowed transitions for every workflow.
5. File upload constraints, virus scanning, document retention, and download authorization.
6. Payment gateway ownership, audit requirements, idempotency, and error/retry rules.
7. Notification, email/SMS, QR/check-in, and analytics integration requirements.

## Implementation acceptance checklist

- [ ] `npm run check` passes in a clean install.
- [ ] All sidebar destinations and breadcrumbs match this handoff.
- [ ] Every visual control either performs its defined action or is intentionally unavailable with an explanation.
- [ ] API calls use typed domain models; no sample data remains in production paths.
- [ ] All table, form, upload, chart, and panel states listed above are implemented.
- [ ] Desktop QA matches the supplied layout and token values; agreed responsive layouts are verified.
- [ ] Keyboard, focus, labels, contrast, and screen-reader behavior have been checked.
- [ ] Critical workflows have automated smoke coverage and API error handling.

## Open product decisions

These require confirmation before engineering estimate or backend implementation: mobile breakpoints/navigation, global search scope, notification behavior, exact export formats, role matrix, approval/rejection reasons, payment gateway provider, QR/check-in rules, retention/compliance rules, and final copy for empty/error states.
