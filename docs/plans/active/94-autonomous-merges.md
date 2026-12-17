# Authorize autonomous PR merges after checks

- **Issue:** #94 (claimed by @apello; verified with `scripts/work.sh check 94`)
- **Owner:** @apello
- **Branch:** `chore/94-autonomous-merges`
- **Status:** In progress
- **Areas touched:** agent instructions, release workflow documentation, skills, decision records
- **Migration number claimed:** none
- **Spec / plan refs:** ADR-001, ADR-003, ADR-004, #94

## Outcome
Allow an authorized agent to push its feature branch, open its task PR and merge it after all release checks pass, without asking for each operation.

## Non-Goals
No direct pushes to main, branch protection changes, bypasses of failing checks, changes to other contributors' work, production data access, or database migrations.

## Current State (verified against the repo, not the plan's checkboxes)
The owner requested autonomous implementation and PR merges. The current agent instructions require separate approval for publication and prohibit merging to main. Main now includes ADR-004 and the agent-claim workflow from PR #93. Repository CI and review-thread gates remain mandatory under ADR-001 and ADR-003.

## Known issues considered
KI-002: Vercel does not wait for checks if protection is bypassed; do not bypass protections. KI-006 and KI-007: database and browser coverage remains incomplete; unverified criteria cannot be marked complete.

## Decisions (confirm questionable ones before implementing)
Record the owner's standing authorization for agents working on their own authorized issue and PR. Allow squash merges only after the current head has passed required checks, review threads are resolved, and all acceptance criteria and applicable verification are complete. Stop on failed or unavailable checks, unresolved findings, unexpected changes, or an issue requiring a separate product, compliance, destructive-action or settings decision. Keep unrelated repositories and other contributors' PRs outside the authorization.

## Proposed Design
Add ADR-005 to amend the publication approval rule, update current instructions and skills to follow the same release gates, and record the standing authorization in project state at closeout. Use existing GitHub and `scripts/review-threads.sh` checks; do not introduce new automation or weaken branch protections.

## Affected Files
`AGENTS.md`, `.agents/skills/prepare-pr/SKILL.md`, `.agents/skills/complete-task/SKILL.md`, `docs/RULES.md`, `docs/WORKFLOW.md`, `docs/PROJECT_STATE.md`, and `docs/decisions/`.

## Acceptance Criteria
- Current instructions and ADR-005 consistently permit authorized agents to publish and merge their own PRs only after all required gates pass.
- `scripts/review-threads.sh <pr> --check` remains a required gate; no CI or protection changes are introduced.
- `npm run quality` and `git diff --check` exit 0.
- Database and browser verification are not claimed as passed when unavailable.

## Verification Plan
Review all publication and merge rules for contradictions; inspect the diff against the prior decision and user request. Run the quality gate and whitespace check. No application, database, or browser behavior changes.

## Risks
Every merge deploys the application and migrations. Authorization does not waive verification or allow deployment of untested migrations. CI is currently reported unreliable; a failing or unavailable required gate blocks autonomous merging.

## Ordered Steps
- [x] 1. Record the decision and update agent release instructions and handoff skills.
- [x] 2. Verify wording, protections and quality; record the standing approval and evidence.
- [ ] 3. Complete required verification and close out the task.

## Progress log
- 2026-12-16: Owner claimed #94 and merged PR #93. Branch rebased on current main. Baseline `npm run quality` passed (481 tests; 11 existing lint warnings). Docker/Podman remains unavailable for local database checks.
- 2026-12-16: Added ADR-005 and updated release instructions and skills to allow authorized agent PR merges only after all required checks, reviews and applicable verification pass. **VERIFIED:** `npm run quality` (481 tests; 11 existing lint warnings), `git diff --check`, and a search of current release rules. No application, database, CI configuration or browser behavior changed. **UNVERIFIED (env):** required local database and browser suites remain unavailable as recorded in #92; do not close out without required verification. Next: record the owner's standing approval and finalize the review.
- 2026-12-16: Recorded the owner's standing authorization in project state, limited to the agent's own task PRs after all gates pass. Direct production and settings changes still need separate approval. CI failure or unavailable verification remains a merge blocker.
