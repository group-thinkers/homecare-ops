'use client'

import { useActionState, useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import AuthShell from '@/components/templates/sign-in/components/AuthShell'
import { signIn, type LoginState } from './actions'

const initialState: LoginState = { error: null }

export default function LoginPage() {
  const [state, action, pending] = useActionState(signIn, initialState)
  const [hashError, setHashError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.slice(1))
    if (params.get('type') === 'invite') {
      window.location.replace('/accept-invite' + window.location.hash)
      return
    }
    if (params.get('error') === 'access_denied') {
      // URL hash is only readable client-side, so it has to be synced from an effect
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHashError('This invitation link has expired or is no longer valid. Please contact your administrator to request a new invitation.')
      return
    }
    if (new URLSearchParams(window.location.search).get('reason') === 'session_expired') {
      setNotice('Your session has expired for security reasons. Please sign in again to continue.')
    }
  }, [])

  return (
    <AuthShell>
      <Typography component="p" variant="subtitle2" color="primary">Daedalus</Typography>
      <Typography component="h1" variant="h4">Sign in</Typography>
      {notice && !state.error && !hashError && <Alert severity="info" role="status">{notice}</Alert>}
      {(state.error || hashError) && <Alert severity="error">{hashError ?? state.error}</Alert>}
      <Box component="form" action={action} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="Email"
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          fullWidth
        />
        <TextField
          label="Password"
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          fullWidth
        />
        <Button type="submit" variant="contained" fullWidth disabled={pending}>
          {pending ? 'Signing in…' : 'Sign in'}
        </Button>
      </Box>
    </AuthShell>
  )
}
