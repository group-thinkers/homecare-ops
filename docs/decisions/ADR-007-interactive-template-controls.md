# ADR-007: Interactive template controls

## Status
Accepted, 2026-12-28. Supersedes the disabled-header-control decision of ADR-006.

## Context
After reviewing the initial #51 preview, @apello requested navigation much closer to the original template and enabled
search, calendar, and notification controls. The owner confirmed template UI behavior without backend integration.

## Decision
Preserve the template's compact navigation rows, rounded icons, top/bottom menu grouping, and account footer.
Keep actual application routes and omit the unrelated discount promotion and fictional account identity.
Enable editable template search, the template calendar picker, and a notifications panel explicitly labeled as not connected.
Do not imply search queries or date selections filter agency data, and do not manufacture live notifications.
Preserve existing shared typography rather than introducing a font change. Broader chart/table extraction is deferred.

## Alternatives
Disabled controls were safe but did not match the requested template fidelity.
Live search/notification integration would require product scope and backend work outside this slice.

## Consequences
Positive: closer visual and interaction fidelity while preserving permissions and route behavior.
Negative: these controls demonstrate template interactions, not operational search/filtering or notification delivery.

## Revisit when
Global search, operational date filtering, and notification delivery have approved requirements and supporting services.
