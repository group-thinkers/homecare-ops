import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import LoginPage from '@/app/(auth)/login/page'
import AcceptInvitePage from '@/app/(auth)/accept-invite/page'
import { signIn } from '@/app/(auth)/login/actions'
import { completeInviteSetup } from '@/app/(auth)/accept-invite/actions'

vi.mock('@/app/(auth)/login/actions', () => ({ signIn: vi.fn() }))
vi.mock('@/app/(auth)/accept-invite/actions', () => ({ completeInviteSetup: vi.fn() }))

beforeEach(() => {
  vi.resetAllMocks()
  window.history.replaceState(null, '', '/')
})

afterEach(() => {
  cleanup()
  window.history.replaceState(null, '', '/')
})

describe('login page', () => {
  it.each([
    ['Remember me', 'Remember me'],
    ['Forgot your password?', 'Password reset'],
    ['Sign in with Google', 'Google sign-in'],
    ['Sign in with Facebook', 'Facebook sign-in'],
  ])('shows a coming-soon dialog for %s without submitting', async (control, title) => {
    render(<LoginPage />)
    const target = control === 'Remember me'
      ? screen.getByRole('checkbox', { name: control })
      : screen.getByRole('button', { name: control })
    target.focus()
    fireEvent.click(target)
    const dialog = screen.getByRole('dialog', { name: title })
    expect(dialog).toHaveTextContent('This feature is not implemented yet. It will be coming soon.')
    expect(signIn).not.toHaveBeenCalled()
    if (control === 'Remember me') expect(target).not.toBeChecked()
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(target).toHaveFocus())
  })

  it('uses the temporary sitemark without a theme switcher', () => {
    render(<LoginPage />)
    expect(screen.getByRole('img', { name: 'Sitemark' })).toBeInTheDocument()
    expect(screen.queryByRole('combobox', { name: 'Color mode' })).not.toBeInTheDocument()
  })

  it('submits the credentials and displays the returned error', async () => {
    vi.mocked(signIn).mockResolvedValue({ error: 'Invalid email or password.' })
    render(<LoginPage />)

    fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: 'tester@example.com' } })
    fireEvent.change(screen.getByLabelText(/^Password/), { target: { value: 'synthetic-password' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid email or password.')
    expect(signIn).toHaveBeenCalledOnce()
    const [previousState, formData] = vi.mocked(signIn).mock.calls[0]
    expect(previousState).toEqual({ error: null })
    expect(formData.get('email')).toBe('tester@example.com')
    expect(formData.get('password')).toBe('synthetic-password')
  })

  it('disables submission while sign in is pending and re-enables it on error', async () => {
    let resolveAction!: (result: { error: string | null }) => void
    vi.mocked(signIn).mockReturnValue(new Promise((resolve) => {
      resolveAction = resolve
    }))
    render(<LoginPage />)

    fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: 'tester@example.com' } })
    fireEvent.change(screen.getByLabelText(/^Password/), { target: { value: 'synthetic-password' } })
    const submit = screen.getByRole('button', { name: 'Sign in' })
    fireEvent.click(submit)

    expect(submit).toBeDisabled()
    fireEvent.click(submit)
    expect(signIn).toHaveBeenCalledOnce()

    await act(async () => resolveAction({ error: 'Unable to sign in.' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Unable to sign in.')
    expect(submit).toBeEnabled()
  })

  it('shows a session-expired notice and replaces it with a sign-in error', async () => {
    window.history.replaceState(null, '', '/login?reason=session_expired')
    vi.mocked(signIn).mockResolvedValue({ error: 'Unable to sign in.' })
    render(<LoginPage />)

    expect(screen.getByRole('status')).toHaveTextContent('Your session has expired for security reasons.')
    fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: 'tester@example.com' } })
    fireEvent.change(screen.getByLabelText(/^Password/), { target: { value: 'synthetic-password' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to sign in.')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('shows an invitation error from an access-denied hash instead of the session notice', () => {
    window.history.replaceState(null, '', '/login?reason=session_expired#error=access_denied')
    render(<LoginPage />)

    expect(screen.getByRole('alert')).toHaveTextContent('This invitation link has expired or is no longer valid.')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(signIn).not.toHaveBeenCalled()
  })
})

describe('accept invitation page', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/accept-invite#type=invite&access_token=synthetic-access&refresh_token=synthetic-refresh')
  })

  function fillForm(confirmPassword: string) {
    fireEvent.change(screen.getByLabelText(/^First name/), { target: { value: '  Test  ' } })
    fireEvent.change(screen.getByLabelText(/^Last name/), { target: { value: '  User  ' } })
    fireEvent.change(screen.getByLabelText(/^Password/), { target: { value: 'synthetic-password' } })
    fireEvent.change(screen.getByLabelText(/^Confirm password/), { target: { value: confirmPassword } })
  }

  it('rejects mismatched passwords without invoking the action', () => {
    render(<AcceptInvitePage />)
    expect(screen.getByRole('img', { name: 'Sitemark' })).toBeInTheDocument()
    expect(screen.queryByRole('combobox', { name: 'Color mode' })).not.toBeInTheDocument()
    fillForm('different-password')
    fireEvent.click(screen.getByRole('button', { name: 'Complete setup' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Passwords do not match.')
    expect(completeInviteSetup).not.toHaveBeenCalled()
  })

  it('submits the invitation, disables submission while pending, and displays an action error', async () => {
    let resolveAction!: (result: { error: string | null }) => void
    vi.mocked(completeInviteSetup).mockReturnValue(new Promise((resolve) => {
      resolveAction = resolve
    }))
    render(<AcceptInvitePage />)
    fillForm('synthetic-password')
    const submit = screen.getByRole('button', { name: 'Complete setup' })
    fireEvent.click(submit)

    expect(completeInviteSetup).toHaveBeenCalledExactlyOnceWith({
      tokens: { access: 'synthetic-access', refresh: 'synthetic-refresh' },
      firstName: 'Test',
      lastName: 'User',
      password: 'synthetic-password',
    })
    expect(submit).toBeDisabled()

    await act(async () => resolveAction({ error: 'Unable to complete setup.' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Unable to complete setup.')
    expect(submit).toBeEnabled()
  })
})
