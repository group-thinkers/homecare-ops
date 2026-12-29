import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { AnchorHTMLAttributes } from 'react'
import Link from 'next/link'
import ColorModeSelect from '@/components/templates/shared-theme/ColorModeSelect'
import AppTheme from '@/components/templates/shared-theme/AppTheme'
import DashboardFrame from '@/app/(dashboard)/DashboardFrame'
import SignIn from '@/components/templates/sign-in/SignIn'
import Dashboard from '@/components/templates/dashboard/Dashboard'

vi.mock('@/components/templates/dashboard/components/MainGrid', () => ({ default: () => <p>Template charts and table</p> }))
vi.mock('next/navigation', () => ({ usePathname: () => window.location.pathname }))
vi.mock('next/link', () => ({
  default: vi.fn(({ prefetch, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { prefetch?: boolean }) => {
    void prefetch
    return <a {...props} onClick={event => {
      event.preventDefault()
      props.onClick?.(event)
    }} />
  }),
}))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
  window.history.replaceState(null, '', '/')
})

describe('template integration', () => {
  it('provides the shared color mode select', () => {
    render(<AppTheme><ColorModeSelect /></AppTheme>)
    expect(screen.getByRole('combobox')).toBeInTheDocument()
  })

  it('uses actual app destinations and selects the parent of a nested route', () => {
    window.history.replaceState(null, '', '/patients/synthetic-record/edit')
    render(<DashboardFrame><p>Page content</p></DashboardFrame>)
    const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }))
    for (const [name, href] of [
      ['Home', '/dashboard'], ['Patients', '/patients'], ['Caregivers', '/caregivers'],
      ['Users', '/settings/users'], ['Payers', '/settings/payers'],
      ['Services', '/settings/services'], ['Logout', '/logout'],
    ]) {
      expect(navigation.getByRole('link', { name })).toHaveAttribute('href', href)
    }
    expect(navigation.getByRole('link', { name: 'Patients' })).toHaveAttribute('aria-current', 'page')
    expect(navigation.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
    expect(vi.mocked(Link).mock.calls.some(([props]) => props.href === '/logout' && props.prefetch === false)).toBe(true)
    expect(screen.getByRole('main')).toHaveTextContent('Page content')
    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Sitemark home' })).toContainElement(
      within(screen.getByRole('link', { name: 'Sitemark home' })).getByRole('img', { name: 'Sitemark' }),
    )
    expect(screen.queryByText('synthetic-record')).not.toBeInTheDocument()
  })

  it('opens mobile navigation with the same destinations and dismisses it after selection', async () => {
    render(<DashboardFrame><p>Page content</p></DashboardFrame>)
    const trigger = screen.getByRole('button', { name: 'Open navigation', hidden: true })
    fireEvent.click(trigger)
    const mobile = within(screen.getByRole('navigation', { name: 'Mobile navigation' }))
    const patients = mobile.getByRole('link', { name: 'Patients' })
    expect(patients).toHaveAttribute('href', '/patients')
    expect(mobile.getByRole('link', { name: 'Logout' })).toHaveAttribute('href', '/logout')
    fireEvent.click(patients)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('keeps public auth content without a shared header or authenticated navigation', () => {
    window.history.replaceState(null, '', '/login')
    render(<SignIn><p>Sign-in form</p></SignIn>)
    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
    expect(screen.getByText('Sign-in form')).toBeInTheDocument()
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(screen.queryByRole('textbox', { name: 'Search' })).not.toBeInTheDocument()
  })

  it('uses dashboard breadcrumbs instead of a large title or sample banner', () => {
    render(<AppTheme><Dashboard /></AppTheme>)
    expect(screen.getByRole('navigation', { name: 'breadcrumb' })).toHaveTextContent('Dashboard')
    expect(screen.getByRole('navigation', { name: 'breadcrumb' })).toHaveTextContent('Home')
    expect(screen.queryByRole('heading', { name: 'Dashboard' })).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByText('Template charts and table')).toBeInTheDocument()
  })

  it('provides interactive dashboard template controls without claiming live notifications', async () => {
    render(<AppTheme><Dashboard /></AppTheme>)
    const search = screen.getByRole('textbox', { name: 'search' })
    fireEvent.change(search, { target: { value: 'sample' } })
    expect(search).toHaveValue('sample')
    expect(screen.getByRole('button', { name: 'Choose date' })).toBeEnabled()
    fireEvent.click(screen.getByRole('button', { name: 'Open notifications' }))
    expect(await screen.findByRole('dialog', { name: 'Notifications' })).toHaveTextContent('not connected yet')
  })
})
