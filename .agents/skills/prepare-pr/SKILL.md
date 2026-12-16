---
name: prepare-pr
description: Prepare a verified branch for a pull request and merge it when authorized and all release gates pass.
disable-model-invocation: true
---

# Prepare Pull Request

Push a feature branch or create its PR only with explicit approval or a standing approval in `docs/PROJECT_STATE.md`.

Before preparing: run `git fetch && git rebase origin/main` (if `package-lock.json` conflicts, take main's and run `npm install --package-lock-only`; if your migration number collides, renumber your unmerged file), re-run `npm run quality` (and `supabase test db` for database work), run `scripts/work.sh overlap`, confirm the working tree is clean, tests and validation evidence exist, read the complete diff, and identify
breaking changes, **migrations (merging deploys them to production, and a bad one cannot be rolled back, only fixed forward)**,
changes to permissions or RLS, and unresolved risks. Confirm nothing sensitive is in the diff (the repository is public).

Prepare a descriptive, concise Conventional Commit-style PR title and a complete, ready-to-paste description. Read
`.github/pull_request_template.md` and `.github/PULL_REQUEST_TEMPLATE/` for applicable templates before drafting. Preserve
the chosen template's headings, comments, checklist items and order; fill its Issue, Areas touched and Migration number
with accurate details. Check checklist items only when verified. Include the summary, why, implementation, testing commands
and results, screenshots or other evidence, risks, rollback (Vercel rollback for the app; a forward-fix migration for the
database), follow-up work, and links to the plan and relevant ADRs as applicable. Explicitly identify checks not run and
do not invent evidence. With explicit or standing authorization, create the PR and squash-merge your own authorized task PR
only after the current head passes all required checks including `CI ok`, required reviews are satisfied, every thread is
resolved (`scripts/review-threads.sh <pr> --check`), the working tree is clean, and all acceptance criteria and applicable
tests are verified. Recheck the head and reviews immediately before merging. Stop if a gate is failing, stale, unavailable
or unverified; never bypass protection. Use `address-pr-feedback` for review comments. Every merge deploys to production.
