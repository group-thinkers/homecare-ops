'use client'

import type { ReactNode } from 'react'
import Card from '@mui/material/Card'
import CssBaseline from '@mui/material/CssBaseline'
import Stack from '@mui/material/Stack'
import { styled } from '@mui/material/styles'
import AppTheme from '../shared-theme/AppTheme'

// Adapted from https://mui.com/material-ui/getting-started/templates/sign-in/
const AuthCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: 'auto',
  [theme.breakpoints.up('sm')]: {
    maxWidth: '450px',
  },
  boxShadow: '0px 3px 12px hsla(220, 30%, 5%, 0.04)',
  ...theme.applyStyles('dark', {
    boxShadow: '0px 3px 12px hsla(220, 30%, 5%, 0.15)',
  }),
}))

const AuthContainer = styled(Stack)(({ theme }) => ({
  minHeight: 'calc((1 - var(--template-frame-height, 0)) * 100dvh)',
  padding: theme.spacing(2),
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(4),
  },
  '&::before': {
    content: '""',
    display: 'block',
    position: 'fixed',
    zIndex: -1,
    inset: 0,
    backgroundImage:
      'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
    backgroundRepeat: 'no-repeat',
    ...theme.applyStyles('dark', {
      backgroundImage:
        'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
    }),
  },
}))

export default function SignIn({
  children,
  disableCustomTheme,
}: {
  children: ReactNode
  disableCustomTheme?: boolean
}) {
  return (
    <AppTheme disableCustomTheme={disableCustomTheme} systemModeOnly>
      <CssBaseline enableColorScheme />
      <AuthContainer direction="column">
        <AuthCard variant="outlined">{children}</AuthCard>
      </AuthContainer>
    </AppTheme>
  )
}
