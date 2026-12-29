# ADR-006: Staged dashboard template delivery

## Status
Accepted, 2026-12-28. Scope approved by @apello for issue #51.

## Context
Phase 11.0–11.2 and #51 specify role-selected operational dashboards. Their underlying workflows and dashboard read
models are incomplete. The existing analytics template can establish the shared UI without inventing operational data.

## Decision
Deliver the template shell and clearly labeled sample analytics first at `/dashboard`, retaining authentication,
active membership, and `dashboard.read`. Replace navigation with working app links and share a contextual header with
public auth pages. Show unfinished header controls disabled and labeled.
Defer role selection, live metrics, variant read models, and freshness/streaming behavior to subsequent delivery.
This stages, rather than abandons, the original operational dashboard goal; original role criteria remain outstanding.

## Alternatives
- Wait for every role workflow: delays useful UI integration.
- Invent operational counts or bypass permissions for a demo: misleading and unsafe.
- Mount the standalone template unchanged: duplicates navigation/theme and breaks existing page composition.

## Consequences
Positive: consistent responsive shell now; preserved permissions, CRUD providers, and auth behavior.
Negative: sample analytics are not operationally useful and must remain visibly labeled until replaced.
The shared header does not promise search, date filtering, notifications, or organization switching.

## Revisit when
Role-specific read models and operational workflows exist (#52–#55), or the owner changes the dashboard scope.
