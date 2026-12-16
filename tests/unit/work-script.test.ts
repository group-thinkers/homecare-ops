// @vitest-environment node
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

let binDir: string
const script = path.resolve('scripts/work.sh')

beforeEach(() => {
  binDir = mkdtempSync(path.join(tmpdir(), 'work-script-test-'))
  writeFileSync(path.join(binDir, 'gh'), `#!/bin/sh
case "$1 $2" in
  "api user") printf '%s\\n' "$MOCK_USER" ;;
  "issue view") printf '%s\\n' "$MOCK_ISSUE" ;;
  *) echo "Unexpected gh command" >&2; exit 1 ;;
esac
`, { mode: 0o755 })
})

afterEach(() => {
  rmSync(binDir, { recursive: true, force: true })
})

function run(command: string, assignees: string[], state = 'OPEN') {
  return spawnSync('bash', [script, command, '42'], {
    encoding: 'utf8',
    env: {
      ...process.env,
      PATH: `${binDir}:${process.env.PATH}`,
      MOCK_USER: 'apello',
      MOCK_ISSUE: JSON.stringify({
        state,
        title: 'Test issue',
        assignees: assignees.map((login) => ({ login })),
      }),
      WORK_DRY_RUN: '1',
      WORK_ALLOW_NON_TTY: '',
    },
  })
}

describe('issue coordination helper', () => {
  it('allows a non-interactive claim for the authenticated user', () => {
    const result = run('claim', [])
    expect(result.status).toBe(0)
    expect(result.stderr).toContain('[dry-run] gh issue edit 42 --add-assignee apello --add-label in-progress')
    expect(result.stderr).toContain('[dry-run] gh issue comment 42')
  })

  it.each([
    { assignees: ['other'], state: 'OPEN' },
    { assignees: ['apello', 'other'], state: 'OPEN' },
    { assignees: [], state: 'CLOSED' },
  ])('refuses to claim an issue held by others or closed: $state $assignees', ({ assignees, state }) => {
    const result = run('claim', assignees, state)
    expect(result.status).not.toBe(0)
    expect(result.stderr).not.toContain('[dry-run] gh issue edit')
  })

  it('does not accept ownership shared with another developer', () => {
    expect(run('check', ['apello', 'other']).status).not.toBe(0)
    expect(run('check', ['apello']).status).toBe(0)
    expect(run('check', []).status).not.toBe(0)
  })

  it('keeps release restricted in non-interactive shells', () => {
    const result = run('release', ['apello'])
    expect(result.status).toBe(3)
    expect(result.stderr).not.toContain('[dry-run] gh issue edit')
  })
})
