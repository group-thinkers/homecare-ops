# ADR-005: Authorized agent pull request merges

Status: Accepted · Date: 2026-12-16

## Context
The owner wants agents to implement issues and complete their own pull requests without asking for each push and merge. Every
merge to `main` deploys the application and may apply database migrations to production, so autonomous operation must retain
the release gates in ADR-001 and the review-thread requirement in ADR-003.

## Decision
This decision amends ADR-004's publication-approval statement and the former per-operation agent approval rules. It does
not change the CI, branch protection, review-thread or migration requirements in ADR-001 through ADR-003.

- The owner may grant standing authorization in `docs/PROJECT_STATE.md` for agents to push feature branches, open pull
  requests and squash-merge their own authorized task PRs into `main`. Without explicit or standing authorization, ask first.
- Before merging, verify the PR targets `main`, the head is the intended commit, all required checks including `CI ok` pass
  on that head, all review threads are resolved, required reviews are satisfied, the working tree is clean, and every
  acceptance criterion and applicable verification is evidenced. Recheck after changes to the head or reviews.
- Treat missing, failing, stale or unavailable checks, unresolved findings, and unverified required tests as blockers. Do
  not bypass protection, force push, push directly to `main`, merge another contributor's PR, or change settings without
  separate authorization.
- Migrations are append-only and require successful database tests before merge. A remote CLI push is a production change,
  not a substitute for testing; direct production changes still need separate authorization.
- Higher-priority instructions or runtime permissions may impose stricter limits than this repository decision.

## Alternatives
- Require approval for every PR and merge: retains a human checkpoint but prevents the requested autonomous workflow.
- Merge when CI is unavailable or use production as a test database: rejected because a merge is a production release.

## Consequences
- Positive: an authorized agent can finish its own verified change without an approval round trip at every Git step.
- Negative: the process depends on effective tests and checks. Broken CI, incomplete verification or unresolved review
  findings stop the workflow and require follow-up instead of an autonomous merge.

## Revisit when
Release protection, verification coverage or production deployment architecture changes, or an unsafe merge occurs.
