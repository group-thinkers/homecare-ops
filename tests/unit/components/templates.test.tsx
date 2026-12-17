import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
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

  it('provides the shared color mode select', () => {
    render(<AppTheme><ColorModeSelect /></AppTheme>)
    expect(screen.getByRole('combobox')).toBeInTheDocument()
  })
})
