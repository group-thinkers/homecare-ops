# ADR-004: Authorized agent issue claims

Status: Accepted · Date: 2026-12-16

## Context
ADR-002 requires developers to claim issues themselves. The owner wants authorized agents to continue across issues without a
human claim for each one, while multiple contributors still share the repository and agents use their developer's GitHub login.

## Decision
This decision supersedes only ADR-002's developer-only claiming rule; its other coordination rules remain in force.

- A developer may authorize an agent to select and claim work on their behalf. The agent uses `scripts/work.sh claim <n>`,
  which assigns the authenticated `gh` user and works without an interactive terminal. The agent must verify the authenticated
  account is the requesting developer, check the board and overlap, and avoid blocked or owner-dependent work.
- The helper refuses closed issues and issues held by anyone else. Agents must not take over other contributors' work; they
  check ownership again before starting. The helper is advisory: its GitHub read and write are not an atomic lock.
- Releasing issues remains a developer action. Approval rules for pushing, pull requests, merges, and settings are unchanged.

## Alternatives
- Retain human-only claims: avoids automated claim mistakes but blocks the requested autonomous workflow.
- Treat issue assignments as an atomic lock: GitHub's separate read and write operations do not provide that guarantee here.

## Consequences
- Positive: authorized agents can record ownership and proceed without an interactive terminal.
- Negative: concurrent claims can race, and agents sharing one GitHub account remain indistinguishable as owners. Board and
  overlap checks and branch-specific claim comments mitigate, but do not eliminate, collision risk.

## Revisit when
Concurrent claim collisions occur or a stronger atomic coordination mechanism becomes available.
