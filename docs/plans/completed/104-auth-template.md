# Authentication template integration

- **Issue:** #104 (claimed for the developer; `scripts/work.sh check 104` passed)
- **Owner:** @apello
- **Branch:** `feat/104-auth-template`
- **Status:** Completed
- **Areas touched:** `src/app/(auth)`, `src/components/templates/sign-in`, `tests/unit/components`, `tests/e2e`
- **Migration number claimed:** none
- **Spec / plan refs:** implementation plan 1.3, MUI template integration pattern

## Outcome
Apply the existing sign-in template to the login and invitation account setup pages.

## Non-Goals
Public registration, new authentication methods, changing invitation or session semantics, database changes.

## Current State (verified)
Login uses a server action and handles invitation and session-expiry redirects. Invitation setup consumes
fragment tokens and completes account setup using the existing client function. Both use the shared
template-derived sign-in layout.

## Known issues considered
KI-005 (existing manual auth validation) remains outside this presentation-only change.

## Decisions
The user confirmed both existing auth pages are in scope. Reuse the template's visual shell while keeping
the current forms and auth handlers; do not copy demo submission, logging, or fake links.
The unused preview was removed; the reusable `SignIn` layout allows tall forms to scroll. The user requested
the default sitemark, no theme changer, and explicit
coming-soon dialogs for the not-yet-implemented remember-me, password-reset, and social sign-in controls.
The remember-me control stays unchecked because it cannot change session persistence yet. Official branding
is tracked separately in #106.

## Proposed Design
Use the shared theme and reusable template shell for both pages, keeping their existing fields, labels,
status and error handling, and redirects. Responsive, keyboard-accessible forms remain the primary content.

## Affected Files
The sign-in template shell, login and accept-invite pages, focused component and browser tests.

## Acceptance Criteria
- `npm run quality`: lint, types, unit tests and build pass.
- Focused component tests: both forms preserve submission, errors, pending state and invitation validation.
- `npm run test:e2e`: existing auth flows pass with a local synthetic Supabase environment.
- Browser inspection: both forms work at desktop and mobile widths; passwords are not placed in URLs and code review
  found no credential logging. The owner accepted the existing invitation-token URL fragment for this release; #110
  tracks reducing that exposure.

## Verification Plan
Run focused component tests, full quality, auth E2E and browser checks. Independently review authentication
and UI changes. Mark unavailable environment-dependent checks explicitly rather than claiming success.

## Risks
Credentials and invitation tokens are sensitive; do not log them. Preserve the existing invitation-token fragment,
server action, and invitation session behavior pending #110.

## Ordered Steps
- [x] 1. Confirm scope and baseline.
- [x] 2. Integrate the reusable shell and preserve both auth forms.
- [x] 3. Add focused tests and independently verify behavior and UI.
- [x] 4. Record verification, review, and prepare the PR.

## Progress log
- 2026-12-24: Confirmed both pages with the owner, created a dedicated worktree, and verified `npm run quality` passes (483 tests; existing lint warnings).
- 2026-12-24: Integrated the template shell into both forms, preserving existing authentication actions and redirects. Browser-checked login and invitation screens at desktop and mobile widths using synthetic configuration; verified mismatch and expiry notices and the color-mode accessible name. Independent auth review found no new session, token, or database risk. Local Supabase-backed E2E is UNVERIFIED (env): Docker is unavailable (KI-007).
- 2026-12-24: Prevented the standalone template preview from logging or submitting credentials. `npm test -- tests/unit/components/auth-pages.test.tsx tests/unit/components/templates.test.tsx` passed 10 tests; `npm run quality` passed 491 tests, typecheck, lint (16 existing warnings), and build. Independent review found no blocking code issues. Awaiting Supabase-backed E2E in CI before completing this issue.
- 2026-12-24: Owner requested the template's sitemark and nonfunctional sign-in options with honest coming-soon dialogs, and removal of the theme switcher. Created #106 for an official logo.
- 2026-12-24: Added and browser-checked the controls and modal with synthetic configuration; verified no horizontal overflow at mobile and desktop sizes. Focused tests passed 15 cases; `npm run quality` passed 496 unit tests, lint, typecheck, and build. Changes remain local for owner review; previous CI passed only for the earlier commit.
- 2026-12-24: Reduced light/dark card shadows and made the auth shell follow system appearance even when an older theme preference is stored. Browser-verified live system-theme switching on both auth routes with synthetic configuration; added an E2E regression case (local E2E remains UNVERIFIED: no Docker). `npm run quality` passed 496 unit tests, lint, typecheck, and build. Changes remain local for review.
- 2026-12-24: Fixed overlapping floating input labels by using the template's separate accessible labels on both auth forms. Browser measurement of all six focused, filled fields showed 14px clearance; `npm run quality` passed 496 tests, lint, typecheck, and build. A browser session also emitted React hydration error #418, previously observed on the template integration; investigate if it recurs. New layout E2E remains unverified locally without Docker.
- 2026-12-24: Owner requested removal of the unused preview; renamed the reusable shell to `SignIn` and documented the MUI template source. The owner asked to retain the unconnected password-reset template for future implementation; login still shows the coming-soon dialog.
- 2026-12-24: `npm run quality` passed with the password-reset template retained: 493 unit tests, lint, typecheck, and build. Changes remain local for owner review.
- 2026-12-24: CI run 51690240797 failed 10 browser tests because the existing partial-name sign-in button locator also matched the new social sign-in buttons. Updated the two existing locators to match the primary button's accessible name exactly. `npm run quality` passed in the feature worktree (493 tests; 16 existing lint warnings); awaiting browser verification in CI.
- 2026-12-24: CI run 51697675784 passed, including 13 browser tests, 112 database assertions, and the review-thread gate. Separate production-mode checks with fresh browser contexts reproduced React hydration error #418 on login in both color schemes; invitation setup did not reproduce it. Development mode did not reproduce it. Cause and impact remain unverified, so do not mark the task complete or merge until investigated. Stopped local browser processes after the owner reported Chromium was being blocked.
- 2026-12-24: With the owner's installed Playwright Chromium, reproduced the login hydration error in production on both Turbopack and webpack; a clean main-branch webpack build did not reproduce it. A diagnostic that removed server-rendered Emotion styles from the response had 0 errors in 8 fresh loads, versus 5 errors in 8 unmodified loads. This suggests a style-insertion race, but does not yet prove the cause. The official MUI Next.js adapter is not installed; evaluate its App Router cache provider and add a production-browser regression test before merging.
- 2026-12-24: Opened and claimed #108 at the owner's request to document and implement the SSR integration separately. Keep #105 unmerged until the hydration regression is resolved and its gates are verified.
- 2026-12-24: Merged stacked PR #109 into the feature branch after CI passed (14 browser tests, 112 database assertions, and all required checks). Its verified source tree exactly matches the merged feature tree. A plan criterion says credentials must not appear in URLs, but the pre-existing invitation flow requires access and refresh tokens in the URL fragment. The fragment is not sent in HTTP requests; the literal criterion conflicts with preserving that flow and needs owner clarification before completion.
- 2026-12-24: The owner approved retaining the existing fragment-based invitation flow for this release and requested #110 to investigate reducing token exposure. The original no-credentials-in-URLs criterion has this explicit exception.
- 2026-12-24: Completed verification: `npm run quality` passed 493 unit tests, lint, typecheck, and build; CI run 51700899395 passed 14 browser tests and `supabase test db` (112 assertions). Browser checks covered both auth pages, responsive layouts, system theme, label spacing, and hydration. Independent reviews found no significant blocking issues. Local Supabase-backed tests remain UNVERIFIED (env), but passed in CI.
