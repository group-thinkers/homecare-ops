'use client'

import { useActionState, useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormLabel from '@mui/material/FormLabel'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import SignIn from '@/components/templates/sign-in/SignIn'
import { FacebookIcon, GoogleIcon, SitemarkIcon } from '@/components/templates/sign-in/components/CustomIcons'
import { signIn, type LoginState } from './actions'

const initialState: LoginState = { error: null }

export default function LoginPage() {
  const [state, action, pending] = useActionState(signIn, initialState)
  const [hashError, setHashError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [unavailableFeature, setUnavailableFeature] = useState<string | null>(null)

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
    <SignIn>
      <Box role="img" aria-label="Sitemark"><SitemarkIcon /></Box>
      <Typography component="h1" variant="h4">Sign in</Typography>
      {notice && !state.error && !hashError && <Alert severity="info" role="status">{notice}</Alert>}
      {(state.error || hashError) && <Alert severity="error">{hashError ?? state.error}</Alert>}
      <Box component="form" action={action} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <FormControl sx={{ gap: 0.75 }}>
          <FormLabel htmlFor="email">Email</FormLabel>
          <TextField id="email" name="email" type="email" autoComplete="email" required fullWidth />
        </FormControl>
        <FormControl sx={{ gap: 0.75 }}>
          <FormLabel htmlFor="password">Password</FormLabel>
          <TextField id="password" name="password" type="password" autoComplete="current-password" required fullWidth />
        </FormControl>
        <FormControlLabel
          control={
            <Checkbox
              checked={false}
              onChange={() => setUnavailableFeature('Remember me')}
            />
          }
          label="Remember me"
        />
        <Button type="submit" variant="contained" fullWidth disabled={pending}>
          {pending ? 'Signing in…' : 'Sign in'}
        </Button>
        <Button type="button" onClick={() => setUnavailableFeature('Password reset')}>
          Forgot your password?
        </Button>
      </Box>
      <Divider>or</Divider>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Button variant="outlined" startIcon={<GoogleIcon />} onClick={() => setUnavailableFeature('Google sign-in')}>
          Sign in with Google
        </Button>
        <Button variant="outlined" startIcon={<FacebookIcon />} onClick={() => setUnavailableFeature('Facebook sign-in')}>
          Sign in with Facebook
        </Button>
      </Box>
      <Dialog
        open={unavailableFeature !== null}
        onClose={() => setUnavailableFeature(null)}
        aria-labelledby="feature-unavailable-title"
        aria-describedby="feature-unavailable-description"
      >
        <DialogTitle id="feature-unavailable-title">{unavailableFeature}</DialogTitle>
        <DialogContent>
          <DialogContentText id="feature-unavailable-description">
            This feature is not implemented yet. It will be coming soon.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUnavailableFeature(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </SignIn>
  )
}
