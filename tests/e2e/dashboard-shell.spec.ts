import { test, expect } from '@playwright/test'
import { signInAndLand, USERS } from './helpers'

test('dashboard and existing workflows share the template shell', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await signInAndLand(page, USERS.adminA)
  await expect(page.getByRole('navigation', { name: 'breadcrumb' })).toContainText('Dashboard')
  await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toHaveCount(0)
  await expect(page.getByRole('alert').and(page.locator(':not(#__next-route-announcer__)'))).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Sitemark home' })).toBeVisible()
  await expect(page.getByRole('textbox', { name: 'search' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Choose date' })).toBeVisible()
  for (const width of [1200, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    const controls = [
      page.getByRole('textbox', { name: 'search' }).locator('..'),
      page.getByRole('button', { name: 'Choose date' }),
      page.getByRole('button', { name: 'Open notifications' }),
      page.getByRole('button', { name: 'Change color mode' }),
    ]
    const boxes = await Promise.all(controls.map(control => control.boundingBox()))
    expect(boxes.every(box => box !== null)).toBe(true)
    const centers = boxes.map(box => box!.y + box!.height / 2)
    expect(Math.max(...centers) - Math.min(...centers)).toBeLessThanOrEqual(1)
  }
  await page.getByRole('button', { name: 'Open notifications' }).click()
  await expect(page.getByRole('dialog', { name: 'Notifications' })).toContainText('not connected yet')
  await page.getByRole('dialog', { name: 'Notifications' }).getByRole('button', { name: 'Close' }).click()
  await expect(page.locator('pre')).toHaveCount(0)
  for (const [name, route] of [
    ['Patients', '/patients'], ['Caregivers', '/caregivers'],
    ['Users', '/settings/users'], ['Payers', '/settings/payers'], ['Services', '/settings/services'],
  ] as const) {
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name }).click()
    await expect(page).toHaveURL(new RegExp(`${route}$`))
    await expect(page.getByRole('banner')).toHaveCount(0)
    await expect(page.getByRole('main')).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name }))
      .toHaveAttribute('aria-current', 'page')
  }
  expect(errors).toEqual([])
})

test('mobile navigation restores focus and routes to existing workflows without overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await signInAndLand(page, USERS.adminA)
  const trigger = page.getByRole('button', { name: 'Open navigation' })
  await trigger.click()
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await expect(page.getByRole('main')).toBeVisible()
  await trigger.click()
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Patients' }).click()
  await expect(page).toHaveURL(/\/patients$/)
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).not.toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1)
})

test('permission-denied pages retain template navigation and accessible main', async ({ page }) => {
  await signInAndLand(page, USERS.schedulerA)
  await page.goto('/settings/users')
  await expect(page.getByRole('main')).toContainText('You are not authorized to view this page.')
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()
  await expect(page.getByRole('main')).toBeVisible()
})

test('public auth pages retain Sitemark without a shared header', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      for (const route of ['/login', '/accept-invite']) {
        await page.goto(route)
        await expect(page.getByRole('banner')).toHaveCount(0)
        await expect(page.getByRole('navigation')).toHaveCount(0)
        await expect(page.getByRole('img', { name: 'Sitemark' })).toBeVisible()
        await expect(page.getByRole('textbox', { name: 'Search' })).toHaveCount(0)
        await expect(page.locator('html')).toHaveAttribute('data-mui-color-scheme', colorScheme)
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1)
      }
    }
  }
  expect(errors).toEqual([])
})
