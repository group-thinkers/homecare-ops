import { beforeEach, describe, expect, it, vi } from 'vitest'
import DashboardPage from '@/app/(dashboard)/dashboard/page'
import { getActiveMembership, getUserProfile, requireAuth } from '@/lib/auth/server'
import { hasPermission } from '@/lib/permissions'
import { redirect } from 'next/navigation'
import Dashboard from '@/components/templates/dashboard/Dashboard'
import UnauthorizedMessage from '@/components/UnauthorizedMessage'

vi.mock('@/lib/auth/server', () => ({
  requireAuth: vi.fn(), getActiveMembership: vi.fn(), getUserProfile: vi.fn(),
}))
vi.mock('@/lib/permissions', () => ({ hasPermission: vi.fn() }))
vi.mock('next/navigation', () => ({ redirect: vi.fn(() => { throw new Error('redirect') }) }))
vi.mock('@/components/templates/dashboard/Dashboard', () => ({ default: () => <p>Sample dashboard</p> }))

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(requireAuth).mockReset()
  vi.mocked(getActiveMembership).mockResolvedValue({
    id: 'membership', organization_id: 'organization', user_id: 'user',
    roles: ['Scheduler'], status: 'Active', joined_at: '2026-01-01',
    disabled_at: null, disabled_by_user_id: null, last_access_review_at: null,
  })
  vi.mocked(hasPermission).mockResolvedValue(true)
})

describe('dashboard server page', () => {
  it('renders template content behind authentication and the membership permission without profile reads', async () => {
    const result = await DashboardPage()
    expect(requireAuth).toHaveBeenCalledOnce()
    expect(hasPermission).toHaveBeenCalledExactlyOnceWith('organization', 'dashboard.read')
    expect(result.type).toBe(Dashboard)
    expect(result.props).toEqual({})
    expect(getUserProfile).not.toHaveBeenCalled()
  })

  it('keeps the unauthorized message instead of rendering sample content', async () => {
    vi.mocked(hasPermission).mockResolvedValue(false)
    expect((await DashboardPage()).type).toBe(UnauthorizedMessage)
    expect(getUserProfile).not.toHaveBeenCalled()
  })

  it('redirects users without an active membership before checking permission', async () => {
    vi.mocked(getActiveMembership).mockResolvedValue(null)
    await expect(DashboardPage()).rejects.toThrow('redirect')
    expect(redirect).toHaveBeenCalledWith('/login')
    expect(hasPermission).not.toHaveBeenCalled()
  })

  it('does not render sample data or check membership when authentication redirects', async () => {
    vi.mocked(requireAuth).mockRejectedValue(new Error('unauthenticated'))
    await expect(DashboardPage()).rejects.toThrow('unauthenticated')
    expect(getActiveMembership).not.toHaveBeenCalled()
    expect(hasPermission).not.toHaveBeenCalled()
  })
})
