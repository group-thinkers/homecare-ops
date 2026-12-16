# Allow agents to claim issues

- **Issue:** #92 (claimed by @apello; verified with `scripts/work.sh check 92`)
- **Owner:** @apello
- **Branch:** `chore/92-agent-claims`
- **Status:** In progress
- **Areas touched:** agent instructions, coordination docs, `scripts/work.sh`, issue template, tests
- **Migration number claimed:** none
- **Spec / plan refs:** ADR-002 coordination; issue #92

## Outcome
Allow an agent authorized by its developer to claim an unclaimed issue for the authenticated GitHub user without an interactive terminal.

## Non-Goals
Do not take over other contributors' issues, alter release approvals, change project-board automation, or modify the application or database.

## Current State (verified against the repo, not the plan's checkboxes)
The claim helper refuses non-interactive use and existing instructions prohibit agent claims. It already rejects another assignee and closed issues. ADR-002 records the old decision.

## Known issues considered
KI-009: local Node is newer than the pinned version; existing engine warning remains. No other listed issue targets this workflow.

## Decisions (confirm questionable ones before implementing)
The owner requested agent claims. Authenticate the owner using `gh api user`; stop if a requested owner differs or another user holds the issue. Release remains developer-only. Record the ADR-002 amendment in ADR-004.

## Proposed Design
Remove the interactive restriction for `claim` only; keep ownership and state checks, and document explicit task authorization and collision checks. Update current instructions and the issue template without rewriting historical ADRs. Exercise `work.sh` with a fake `gh`, without changing live issues.

## Affected Files
`scripts/work.sh`, agent instructions and skills, coordination docs, the task issue template, a new ADR and focused tests.

## Acceptance Criteria
- `npm test -- tests/unit/work-script.test.ts` passes non-interactive claim, closed and foreign-owned refusal, and release guard checks using a fake GitHub CLI.
- `npm run quality` exits 0.
- `git diff --check` exits 0.
- Current workflow instructions agree on authorized agent claims and retain publication and ownership safeguards.

## Verification Plan
Run the focused CLI tests and full quality gate; inspect the diff and search current instructions for contradictory claiming rules. No database or browser behavior changes.

## Risks
GitHub reads and writes are not atomic; simultaneous claim attempts can race. The helper is an advisory coordination aid, not a security boundary. Do not assign someone else's issue or publish changes without permission.

## Ordered Steps
- [x] 1. Record the coordination decision and update current instructions.
- [x] 2. Implement non-interactive claims and test ownership and release safeguards.
- [ ] 3. Complete required database and browser verification, inspect the final diff, and record evidence.

## Progress log
- 2026-12-16: Owner claimed #92. Baseline `npm run quality` passed in the isolated worktree (475 tests; 11 lint warnings) after restoring locked dependencies with owner approval. `npm ci` reported 8 moderate and 2 critical dependency advisories; no dependency changes are in scope.
- 2026-12-16: Implemented authorized non-interactive claims and documented the ADR-002 amendment in ADR-004. **VERIFIED:** focused mock-CLI tests (6 passed), `npm run quality` (481 tests; 11 existing lint warnings), `bash -n scripts/work.sh`, and `git diff --check`. **UNVERIFIED (env):** `supabase start` lacks Docker/Podman and `supabase test db` cannot connect. Browser tests were not run: their runner dynamically evaluates shell output. No database or browser behavior changed. Follow-up: resolve required verification before closeout; update the remaining coordination statements in project state at closeout.
