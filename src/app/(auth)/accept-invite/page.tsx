'use client'

import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import FormControl from '@mui/material/FormControl'
import FormLabel from '@mui/material/FormLabel'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import SignIn from '@/components/templates/sign-in/SignIn'
import { SitemarkIcon } from '@/components/templates/sign-in/components/CustomIcons'
import { completeInviteSetup } from './actions'

export default function AcceptInvitePage() {
  const [tokens, setTokens] = useState<{ access: string; refresh: string } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.slice(1))
    const type = params.get('type')
    const access = params.get('access_token')
    const refresh = params.get('refresh_token')

    if (type !== 'invite' || !access || !refresh) {
      window.location.replace('/login')
      return
    }

    // URL hash is only readable client-side, so it has to be synced from an effect
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTokens({ access, refresh })
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!tokens) return

    const form = new FormData(e.currentTarget)
    const firstName = (form.get('firstName') as string).trim()
    const lastName = (form.get('lastName') as string).trim()
    const password = form.get('password') as string
    const confirm = form.get('confirmPassword') as string

    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    setPending(true)
    setError(null)

    const { error } = await completeInviteSetup({ tokens, firstName, lastName, password })

    if (error) {
      setError(error)
      setPending(false)
      return
    }

    window.location.replace('/dashboard')
  }

  if (!tokens) return null

  return (
    <SignIn>
      <Box role="img" aria-label="Sitemark"><SitemarkIcon /></Box>
      <Typography component="h1" variant="h4">Accept Invitation</Typography>
      <Typography color="text.secondary">Set up your account to get started.</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <FormControl sx={{ gap: 0.75 }}>
          <FormLabel htmlFor="firstName">First name</FormLabel>
          <TextField id="firstName" name="firstName" autoComplete="given-name" required fullWidth />
        </FormControl>
        <FormControl sx={{ gap: 0.75 }}>
          <FormLabel htmlFor="lastName">Last name</FormLabel>
          <TextField id="lastName" name="lastName" autoComplete="family-name" required fullWidth />
        </FormControl>
        <FormControl sx={{ gap: 0.75 }}>
          <FormLabel htmlFor="password">Password</FormLabel>
          <TextField
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            slotProps={{ htmlInput: { minLength: 8 } }}
            required
            fullWidth
          />
        </FormControl>
        <FormControl sx={{ gap: 0.75 }}>
          <FormLabel htmlFor="confirmPassword">Confirm password</FormLabel>
          <TextField
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            slotProps={{ htmlInput: { minLength: 8 } }}
            required
            fullWidth
          />
        </FormControl>
        <Button type="submit" variant="contained" fullWidth disabled={pending}>
          {pending ? 'Setting up account…' : 'Complete setup'}
        </Button>
      </Box>
    </SignIn>
  )
}

