# ADR-008: Defer the global header

## Status
Accepted, 2026-12-28. Supersedes the mounted global-header and sample-banner choices in ADR-006/ADR-007.

## Context
After the second #51 visual review, @apello requested removal of the shared Home/search/calendar/notifications row,
removal of the sample notice and large Dashboard heading, restoration of dashboard breadcrumbs, and default Sitemark branding.

## Decision
Do not mount a global desktop/auth header. Preserve existing CRUD page headers and template dashboard breadcrumbs.
Keep the compact template navigation, account footer, and a mobile-only Sitemark/menu row so navigation remains accessible.
Restore the existing sign-in composition unchanged, including its Sitemark logo and system-only theme.
Use Sitemark in authorized navigation pending the official logo work. Keep static template analytics without the notice banner;
they are still illustrative, not agency metrics. Role-specific operational data remains deferred.
Retain the original template header/search/calendar components for a future design, without wiring them into application pages.

## Alternatives
Keeping the shared top row would contradict the owner's reviewed scope.
Removing mobile navigation too would make existing workflows unreachable on narrow screens.

## Consequences
Positive: closer template fidelity, less duplicate page chrome, unchanged auth behavior and domain permissions.
Negative: global search/calendar/notification/desktop appearance controls are not currently mounted; the global header needs
a future product decision. Template analytics must not be represented as live agency results.

## Revisit when
The owner approves a new global-header design or the operational dashboard read models are implemented.
