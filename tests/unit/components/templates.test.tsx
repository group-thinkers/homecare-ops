import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import ColorModeSelect from '@/components/templates/shared-theme/ColorModeSelect'
import AppTheme from '@/components/templates/shared-theme/AppTheme'

afterEach(cleanup)

describe('template integration', () => {
  it('provides the shared color mode select', () => {
    render(<AppTheme><ColorModeSelect /></AppTheme>)
    expect(screen.getByRole('combobox')).toBeInTheDocument()
  })
})
