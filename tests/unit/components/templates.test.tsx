import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import SignIn from '@/components/templates/sign-in/SignIn'
import ColorModeSelect from '@/components/templates/shared-theme/ColorModeSelect'
import AppTheme from '@/components/templates/shared-theme/AppTheme'

afterEach(cleanup)

describe('template integration', () => {
  it('renders the sign-in template under the shared theme', () => {
    render(<SignIn />)
    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('your@email.com')).toBeInTheDocument()
  })

  it('does not submit or log credentials in the sign-in preview', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    render(<SignIn />)
    fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: 'tester@example.com' } })
    fireEvent.change(screen.getByLabelText(/^Password/), { target: { value: 'synthetic-password' } })
    const form = screen.getByRole('button', { name: 'Sign in' }).closest('form')
    expect(form).not.toBeNull()
    const submit = new Event('submit', { bubbles: true, cancelable: true })
    fireEvent(form!, submit)
    expect(submit.defaultPrevented).toBe(true)
    expect(log).not.toHaveBeenCalled()
    expect(screen.getByRole('status')).toHaveTextContent('This preview is not connected to authentication.')
    log.mockRestore()
  })

  it('updates preview validation and notice on each submission', () => {
    render(<SignIn />)
    const email = screen.getByLabelText(/^Email/)
    const password = screen.getByLabelText(/^Password/)
    const submit = screen.getByRole('button', { name: 'Sign in' })

    fireEvent.change(email, { target: { value: 'invalid' } })
    fireEvent.change(password, { target: { value: 'abc' } })
    fireEvent.click(submit)
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument()
    expect(screen.getByText('Password must be at least 6 characters long.')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    fireEvent.change(email, { target: { value: 'tester@example.com' } })
    fireEvent.change(password, { target: { value: 'synthetic-password' } })
    fireEvent.click(submit)
    expect(screen.getByRole('status')).toBeInTheDocument()

    fireEvent.change(email, { target: { value: 'invalid' } })
    fireEvent.click(submit)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('provides the shared color mode select', () => {
    render(<AppTheme><ColorModeSelect /></AppTheme>)
    expect(screen.getByRole('combobox')).toBeInTheDocument()
  })
})
