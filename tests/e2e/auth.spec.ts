import { test, expect } from '@playwright/test'
import { USERS, signIn, signInAndLand } from './helpers'

test.describe('authentication', () => {
  test('auth pages hydrate without errors in both system themes', async ({ browser, baseURL }) => {
    for (const colorScheme of ['light', 'dark'] as const) {
      for (const [route, heading] of [
        ['/login', 'Sign in'],
        ['/accept-invite#type=invite&access_token=synthetic-access&refresh_token=synthetic-refresh', 'Accept Invitation'],
      ] as const) {
        for (let attempt = 0; attempt < 3; attempt++) {
          const context = await browser.newContext({ baseURL, colorScheme })
          const page = await context.newPage()
          const errors: string[] = []
          page.on('pageerror', (error) => errors.push(error.message))
          try {
            await page.goto(route, { waitUntil: 'networkidle' })
            await expect(page.getByRole('heading', { name: heading })).toBeVisible()
            expect(errors).toEqual([])
          } finally {
            await context.close()
          }
        }
      }
    }
  })

  test('field labels remain above inputs when focused and filled', async ({ page }) => {
    for (const [route, ids] of [
      ['/login', ['email', 'password']],
      ['/accept-invite#type=invite&access_token=synthetic-access&refresh_token=synthetic-refresh', ['firstName', 'lastName', 'password', 'confirmPassword']],
    ] as const) {
      await page.goto(route)
      for (const id of ids) {
        const input = page.locator(`input[id="${id}"]`)
        const label = page.locator(`label[for="${id}"]`)
        await input.fill('synthetic-value')
        await input.focus()
        const labelBox = await label.boundingBox()
        const fieldBox = await input.locator('..').boundingBox()
        expect(labelBox).not.toBeNull()
        expect(fieldBox).not.toBeNull()
        expect(labelBox!.y + labelBox!.height).toBeLessThan(fieldBox!.y)
      }
    }
  })

  test('login and invitation setup follow system color scheme even with a stored preference', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.addInitScript(() => localStorage.setItem('mode', 'light'))
    for (const route of ['/login', '/accept-invite#type=invite&access_token=synthetic-access&refresh_token=synthetic-refresh']) {
      await page.goto(route)
      await expect(page.locator('html')).toHaveAttribute('data-mui-color-scheme', 'dark')
      await page.emulateMedia({ colorScheme: 'light' })
      await expect(page.locator('html')).toHaveAttribute('data-mui-color-scheme', 'light')
      await page.emulateMedia({ colorScheme: 'dark' })
      await expect(page.locator('html')).toHaveAttribute('data-mui-color-scheme', 'dark')
    }
  })

  test('signed-out visitors are sent to the login page and remember where they were going', async ({ page }) => {
    await page.goto('/patients')
    await expect(page).toHaveURL(/\/login\?redirectTo=%2Fpatients/)
    await expect(page.getByRole('button', { name: 'Sign in', exact: true })).toBeVisible()
  })

  test('the root URL leads signed-out visitors to login', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL(/\/login/)
  })

  test('wrong credentials show an error and keep the user on the login page', async ({ page }) => {
    await signIn(page, USERS.adminA, 'not-the-password')
    await expect(page.getByText('Invalid email or password.')).toBeVisible()
    await expect(page).toHaveURL(/\/login/)
  })

  test('a valid sign-in reaches the dashboard', async ({ page }) => {
    await signInAndLand(page, USERS.adminA)
    await expect(page.getByRole('navigation', { name: 'breadcrumb' })).toContainText('Dashboard')
  })

  test('a signed-in user is bounced away from the login page', async ({ page }) => {
    await signInAndLand(page, USERS.adminA)
    await page.goto('/login')
    await expect(page).toHaveURL(/\/dashboard/)
  })

  test('signing out ends the session', async ({ page }) => {
    // Own user: signing out revokes all of that user's sessions, which would break parallel tests.
    await signInAndLand(page, USERS.logoutA)
    await page.goto('/logout')
    await expect(page).toHaveURL(/\/login/)
    await page.goto('/patients')
    await expect(page).toHaveURL(/\/login/)
  })
})
