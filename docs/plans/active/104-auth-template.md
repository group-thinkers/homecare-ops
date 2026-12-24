# Authentication template integration

- **Issue:** #104 (claimed for the developer; `scripts/work.sh check 104` passed)
- **Owner:** @apello
- **Branch:** `feat/104-auth-template`
- **Status:** In progress
- **Areas touched:** `src/app/(auth)`, `src/components/templates/sign-in`, `tests/unit/components`, `tests/e2e`
- **Migration number claimed:** none
- **Spec / plan refs:** implementation plan 1.3, MUI template integration pattern

## Outcome
Apply the existing sign-in template to the login and invitation account setup pages.

## Non-Goals
Public registration, new authentication methods, changing invitation or session semantics, database changes.

## Current State (verified)
Login uses a server action and handles invitation and session-expiry redirects. Invitation setup consumes
fragment tokens and completes account setup using the existing client function. The standalone sign-in template
has demo-only submission and social actions and must not be used as an authentication implementation.

## Known issues considered
KI-005 (existing manual auth validation) remains outside this presentation-only change.

## Decisions
The user confirmed both existing auth pages are in scope. Reuse the template's visual shell while keeping
the current forms and auth handlers; do not copy demo submission, logging, social actions, or fake links.
The reusable preview now prevents credential submission and explicitly says it is not connected. The shared
shell allows tall forms to scroll and keeps the color selector in flow to avoid overlapping on small screens.

## Proposed Design
Use the shared theme and reusable template shell for both pages, keeping their existing fields, labels,
status and error handling, and redirects. Responsive, keyboard-accessible forms remain the primary content.

## Affected Files
The sign-in template shell, login and accept-invite pages, focused component and browser tests.

## Acceptance Criteria
- `npm run quality`: lint, types, unit tests and build pass.
- Focused component tests: both forms preserve submission, errors, pending state and invitation validation.
- `npm run test:e2e`: existing auth flows pass with a local synthetic Supabase environment.
- Browser inspection: both forms work at desktop and mobile widths; no credentials appear in URLs or logs.

## Verification Plan
Run focused component tests, full quality, auth E2E and browser checks. Independently review authentication
and UI changes. Mark unavailable environment-dependent checks explicitly rather than claiming success.

## Risks
Credentials and invitation tokens are sensitive; do not log them or pass them in URLs. Preserve current
server action and invitation session behavior. The template's demo handler is unsafe for production use.

## Ordered Steps
- [x] 1. Confirm scope and baseline.
- [x] 2. Integrate the reusable shell and preserve both auth forms.
- [ ] 3. Add focused tests and independently verify behavior and UI.
- [ ] 4. Record verification, review, and prepare the PR.

## Progress log
- 2026-12-24: Confirmed both pages with the owner, created a dedicated worktree, and verified `npm run quality` passes (483 tests; existing lint warnings).
- 2026-12-24: Integrated the template shell into both forms, preserving existing authentication actions and redirects. Browser-checked login and invitation screens at desktop and mobile widths using synthetic configuration; verified mismatch and expiry notices and the color-mode accessible name. Independent auth review found no new session, token, or database risk. Local Supabase-backed E2E is UNVERIFIED (env): Docker is unavailable (KI-007).
- 2026-12-24: Prevented the standalone template preview from logging or submitting credentials. `npm test -- tests/unit/components/auth-pages.test.tsx tests/unit/components/templates.test.tsx` passed 10 tests; `npm run quality` passed 491 tests, typecheck, lint (16 existing warnings), and build. Independent review found no blocking code issues. Awaiting Supabase-backed E2E in CI before completing this issue.
