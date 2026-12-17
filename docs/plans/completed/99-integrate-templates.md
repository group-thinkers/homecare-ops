# Integrate dashboard and sign-in templates with shared-theme

- **Issue:** #99 (claimed by @apello; confirmed with `scripts/work.sh check 99`)
- **Owner:** @apello
- **Branch:** `feat/99-integrate-templates`
- **Status:** Completed (2026-12-16)
- **Areas touched:** `src/components/templates`, `package.json`, `package-lock.json`, `tests/unit/components`
- **Migration number claimed:** none
- **Spec / plan refs:** none (UI groundwork for #51)

## Outcome
The MUI `dashboard` and `sign-in` templates compile, lint and build in this repo and render under `shared-theme`, with the design unchanged.

## Non-Goals
Wiring either template into `/login` or `/dashboard`; role-aware data (#51); changing sign-in's demo behavior.

## Decisions
- Add the stock MUI `ColorModeSelect` and `ColorModeIconDropdown` to `shared-theme` (the templates import them).
- Remove the `.js` copies of every `.tsx` file and `Title.tsx.preview`; convert `dataGrid.js` to typed TypeScript.
- Add `@mui/x-charts`, `@mui/x-tree-view` and `@react-spring/web`, which the dashboard template requires.
- Type-only lint fixes; the date-picker button no longer passes `slotProps`/`inputRef` to the DOM.

## Acceptance Criteria
- [x] `npm run quality` passes (0 lint errors, typecheck, 483 unit tests, build).
- [x] Dashboard and sign-in rendered in a browser under `AppTheme` (light and dark); design matches the original.
- [x] No routes changed.

## Notes
- Sign-in still logs the submitted values and the social buttons use `alert()`; do not mount it on `/login` as is.
- A React hydration mismatch (#418) also occurs for the existing `DashboardFrame` in production builds; not caused by this change.

## Progress log
- 2026-12-16: implemented, verified, opened PR.
