# ADR-009: Dashboard-only template controls

## Status
Accepted, 2026-12-28. Clarifies ADR-008.

## Context
After removing the global header, @apello requested the original template controls to the right of the dashboard
breadcrumbs on desktop only. Other pages and public authentication should not regain the shared top row.

## Decision
Render search, date picker, notifications, and theme controls alongside dashboard breadcrumbs at desktop widths.
Keep breadcrumbs on mobile and retain the separate mobile navigation control. Search and date selection are local
template interactions, not operational filters; notifications explicitly indicate they are not connected. Do not
display a fabricated notification badge. The global header remains deferred.

## Alternatives
A shared top row on all pages contradicts the owner's placement decision. Removing controls from the dashboard loses
the requested template composition.

## Consequences
The dashboard more closely matches the template without changing other pages or introducing domain queries. The
template controls do not yet provide global search, operational date filtering, or live notification delivery.

## Revisit when
The owner approves the global-header design or backend support for these controls.
