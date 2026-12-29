# Dashboard template and shared shell

- **Issue:** #51, checked for @apello
- **Owner:** @apello
- **Branch:** `feat/51-dashboard-template-shell`
- **Status:** In progress
- **Areas touched:** dashboard layout, template components, UI tests, UI docs, preview ignore rules
- **Migration number claimed:** none
- **Spec / plan refs:** Phase 11.0–11.2; ADR-006 through ADR-009

## Outcome
Integrate the existing dashboard template at `/dashboard` and replace authenticated navigation with the template treatment.
Final owner-reviewed scope: no global header, no sample notice/banner, no large Dashboard heading. Use dashboard breadcrumbs
with desktop-only template controls and default Sitemark branding; preserve existing sign-in and mobile navigation.

## Non-Goals
Role variants, live metrics/read models, new permissions/RPCs, unfinished shift/call-off links, search/notifications,
organization switching, branding, visitor demo authentication, public theme persistence, and unrelated CRUD redesign.
This slice does not satisfy or close the original role-specific requirements of #51.

## Current State
Verified: dashboard renders session JSON; template is unused and has a competing shell and fictional navigation.
Auth pages share SignIn presentation with system-only theme. CRUD pages need their existing theme/providers.
Issue worktree baseline: `npm run quality` passed (493 tests, typecheck, build; existing lint warnings).
Initial build could not resolve worktree dependencies; `npm ci --no-audit --no-fund` restored them, then quality passed.
Root quality scanned nested worktree outputs; isolated worktree avoids that unrelated tooling problem.

## Known issues considered
KI-003 is directly coupled: ensure the main landmark is outside temporary drawer containers.
KI-007: local Supabase is unavailable (no container runtime); authenticated E2E may be unverified.
KI-017: apply available optimization rules; this slice introduces no operational queries.
KI-018/019: preserve bounded reads and use actual route-group paths.
Synthetic-data-only policy remains unchanged.

## Decisions
Owner confirmed `/dashboard` and deferred role variants.
Final preview feedback supersedes the global-header and sample-banner choices. Match original compact navigation,
grouping, and account footer; omit the discount card. Restore default Sitemark and dashboard breadcrumbs.
Preserve permission gates, root redirect, logout without prefetch, and public system-only theme.
Use one authenticated shell; content-only dashboard avoids nested providers/main.

## Proposed Design
DashboardFrame retains CRUD notifications/dialogs/theme and composes template sidebar/mobile navigation.
Desktop/mobile menus share actual app destinations and pathname-based active states.
Public auth composition remains unchanged. Sitemark appears in the existing auth card and authorized navigation.
CRUD page headers/breadcrumbs remain local. Dashboard uses template Dashboard/Home breadcrumbs and desktop-only search,
date, notifications and theme controls; no large title or notice.
Dashboard renders static MainGrid behind the existing server permission gate.
No fake operational counts, artificial streaming, new fetches, or cosmetic profile reads.

## Affected Files
DashboardFrame, dashboard page/layout; template Dashboard/breadcrumb/nav components;
directly coupled demo controls; template/dashboard unit tests and shell E2E; ADR/index and UI docs.
No domain service/action/schema/migration changes.

## Acceptance Criteria
1. Focused Vitest: allowed/denied/no-membership dashboard, no profile dump/read, actual menu links and nested selection,
   dashboard breadcrumbs/no large heading or notice, Sitemark/public context, existing auth submission and validation.
2. Browser: no global header, desktop/mobile layout, accessible main with closed drawer, drawer keyboard/focus/navigation,
   no overflow at 390px/1440px, light/dark hydration, auth redirects/logout.
3. `npm run quality` passes; `git diff --check` passes.
Results must be labeled VERIFIED / UNVERIFIED (env) / ASSUMED; no weakened tests.

## Verification Plan
`npx vitest run tests/unit/components/templates.test.tsx tests/unit/components/auth-pages.test.tsx tests/unit/components/dashboard-page.test.tsx`
`npm run test:e2e -- tests/e2e/auth.spec.ts tests/e2e/dashboard-shell.spec.ts`
`npm run quality`
Browser smoke with synthetic presentation only is not evidence of authenticated end-to-end behavior.
Database tests are not required without database changes.

## Risks
Duplicate theme/main/header, CRUD style regressions, misleading sample metrics, inactive controls, mobile focus loss,
and public auth/theme regression. Preserve existing patterns and test each directly.
Do not modify unrelated root work. Present changes/recommended fixes before any PR.

## Ordered Steps
- [x] 1. Isolated worktree and green baseline; plan and bounded-scope ADR.
- [x] 2. Authenticated template navigation with Sitemark.
- [x] 3. Preserve default sign-in; defer global header.
- [x] 4. Template dashboard breadcrumbs/content behind unchanged server gates.
- [ ] 5. Focused tests and browser verification.
- [ ] 6. Final quality, review, evidence, and user review before PR.

## Progress log
- Planning approved: scope choices above confirmed; issue ownership verified.
- Baseline: isolated worktree quality passed after restoring missing dependencies. Chromium available; local Supabase unavailable.
- Initial preview: desktop/mobile shell rendered in the in-IDE browser; one accessible main/header, Escape focus restoration,
  no page errors, and no horizontal overflow. Initial focused suite passed 18 tests.
- Browser: five public/dev checks passed; signed-out redirect retained no redirectTo under the dev fixture. Recheck production
  before concluding whether this is a regression. Full authenticated suite is UNVERIFIED (env): no Docker/Podman.
- Owner feedback: restore template navigation fidelity and enabled UI controls, preserve typography, defer broader chart/table
  extraction. ADR-007 records the confirmed revision. Temporary Next preview route removed before final builds.
- Revised focused tests: 19 passed. The owner requested retaining an easier local visual preview and git-ignoring it.
  `/shell-preview` is an ignored development-only helper; production returns not-found and real protected routes are unchanged.
- Second revision verified before the latest feedback: full quality passed (500 tests, lint, typecheck, build), four public
  Chromium tests passed, calendar selection and notification panel exercised in the in-IDE browser.
- Final owner feedback: remove shared header/sample banner/large title; restore breadcrumbs and Sitemark (ADR-008).
  Original auth composition and unused template header controls restored; latest validation is next.
- Latest owner feedback: show template controls to the right of dashboard breadcrumbs on desktop only (ADR-009).
- `npm run quality`: VERIFIED after desktop controls (502 tests passed, typecheck/build passed, existing lint warnings).
  Public-auth Chromium selection: 4 passed. Full authenticated E2E remains UNVERIFIED (env): no Docker/Podman.
- Header alignment: fixed the CRUD form theme's 6px input top margin for the unlabeled dashboard search and vertically
  centered the control stack. In-IDE Chromium measured center spread 0px at requested widths 1200, 1440, and 1920;
  targeted Vitest (10 tests), ESLint, TypeScript, and `git diff --check` passed. Added an E2E alignment assertion for CI.
- Publication requested: `npm run quality` VERIFIED again (502 unit tests, lint, typecheck, build); `npm run test:e2e`
  UNVERIFIED (env), Docker/Podman missing; `supabase test db` UNVERIFIED (env), local database refused connection.
  Public-auth Chromium selection passed 4 tests; authenticated browser and database suites must run in CI.
  Independent adversarial route-security review requested; #51 remains open because role-specific work is deferred.
- Independent security review: no vulnerabilities found in the changed routes. The reviewer confirmed the dashboard's
  authentication, active-membership and `dashboard.read` checks, and traced authorization pages to their shared permission
  checks. The review did not independently test underlying RLS or run authenticated E2E; CI remains required.
- PR CI: database tests passed; browser tests failed because the dashboard alert assertion matched Next.js's hidden
  route announcer. The assertion now excludes only that framework element while retaining the check for application alerts.
- Correction verification: `npm run quality` VERIFIED in the feature worktree (502 tests, lint, typecheck, build);
  a Chromium check VERIFIED that the locator excludes a shadow-root route announcer and detects an application alert.
  The authenticated browser suite remains UNVERIFIED locally and must pass on the updated CI head.
