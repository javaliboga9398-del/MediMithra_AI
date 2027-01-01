import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { dashboardCopy } from '../src/features/dashboard/copy'
import { accountCopy } from '../src/features/auth/copy'
import { interpolate } from '../src/i18n/interpolate'
import { languages } from '../src/features/landing/languages'

async function enter(page: Page, code = 'en', caregiver = false) {
  await page.goto('/auth/login')
  await page.locator('select').selectOption(code)
  await page.locator('.ac-secondary').click()
  await page
    .getByRole('radio')
    .nth(caregiver ? 1 : 0)
    .check()
  await page.locator('.ac-primary').click()
  await page.locator('.ac-ack input').check()
  await page.locator('.ac-primary').click()
  await page.locator('.ac-primary').click()
  await expect(page).toHaveURL(/\/dashboard$/)
}
async function fit(page: Page) {
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  expect(
    await page.locator('main').evaluate((main) =>
      [...main.querySelectorAll('h1,h2,p,a,button,strong,select')]
        .filter((e) => {
          const r = e.getBoundingClientRect()
          return r.left < -1 || r.right > innerWidth + 1 || e.scrollWidth > e.clientWidth + 1
        })
        .map((e) => e.outerHTML.slice(0, 100)),
    ),
  ).toEqual([])
}
async function audit(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([])
}
for (const { code } of languages)
  test(
    code + ' dashboard sections, previews and five responsive widths',
    async ({ page }, info) => {
      test.setTimeout(60000)
      const t = dashboardCopy[code],
        a = accountCopy[code]
      await enter(page, code)
      await expect(page.locator('h1')).toHaveText(interpolate(t.greeting, { name: 'Ravi' }))
      await expect(page.locator('html')).toHaveAttribute('lang', code)
      await expect(page.locator('.db-stat strong')).toHaveText(['4', '4', '2', '1'])
      await expect(page.locator('.db-documents')).toContainText(t.explained)
      await expect(page.locator('.db-documents')).toContainText(t.processing)
      await expect(page.locator('.db-documents')).toContainText(t.uploaded)
      await expect(page.locator('.db-documents')).toContainText(t.needsReview)
      await expect(page.locator('.db-medications li[data-verified=false]')).toContainText(
        t.noReminder,
      )
      await expect(page.locator('.db-medications')).toContainText(t.acknowledged)
      await expect(page.locator('.db-medications')).toContainText(t.deferred)
      await expect(page.locator('.db-activity li')).toHaveCount(4)
      await audit(page)
      const initial = page.viewportSize()!
      for (const width of info.project.name === 'desktop' ? [1440, 1280, 768] : [390, 320]) {
        await page.setViewportSize({ width, height: 900 })
        await fit(page)
      }
      await page.setViewportSize(initial)
      await page.screenshot({
        path: 'screenshots/dashboard-' + code + '-' + info.project.name + '.png',
        fullPage: true,
      })
      await page.locator('.db-quick a').last().click()
      await expect(page.locator('h1')).toHaveText(t.assistant)
      await expect(page.locator('.db-preview')).toContainText(t.assistantBody)
      await expect(page.locator('select')).toHaveValue(code)
      await page.getByRole('link', { name: t.back, exact: true }).click()
      await expect(page.locator('h1')).toHaveText(interpolate(t.greeting, { name: 'Ravi' }))
      if (info.project.name === 'mobile') {
        const open = page.getByRole('button', { name: t.menu })
        await open.click()
        await expect(page.getByRole('dialog')).toBeVisible()
        await page.keyboard.press('Escape')
        await expect(open).toBeFocused()
        await open.click()
        await page.getByRole('dialog').getByRole('link', { name: t.profile, exact: true }).click()
        await expect(page.locator('h1')).toHaveText(t.profile)
        await expect(page.getByRole('dialog')).not.toBeVisible()
      } else {
        for (const [key, path] of [
          ['reports', 'reports'],
          ['medications', 'medications'],
          ['history', 'history'],
          ['caregivers', 'caregivers'],
          ['profile', 'profile'],
        ] as const) {
          await page.locator('.db-sidebar').getByRole('link', { name: t[key], exact: true }).click()
          await expect(page).toHaveURL(new RegExp('/dashboard/' + path + '$'))
          await expect(page.locator('h1')).toHaveText(t[key])
          await expect(page.locator('.db-preview')).toContainText(t.preview)
        }
      }
      await page.locator('.db-footer').getByRole('link', { name: a.home, exact: true }).click()
      await expect(page.locator('.opening')).toBeVisible()
      await page.goto('/dashboard')
      await expect(page).toHaveURL(/auth\/login$/)
    },
  )
test('loading, reminder actions, isolated unclear instructions, empty and recoverable error states', async ({
  page,
}, info) => {
  await enter(page)
  await expect(page.locator('h1')).toHaveText('Hello, Ravi.')
  await page
    .locator('.db-next')
    .getByRole('button', { name: 'Acknowledge reminder', exact: true })
    .click()
  await expect(page.locator('.db-announcement')).toHaveText(dashboardCopy.en.received)
  await page.locator('.db-language select').selectOption('kn')
  await expect(page.locator('.db-announcement')).toHaveText(dashboardCopy.kn.received)
  await expect(page.locator('.db-medications li').filter({ hasText: 'Example B' })).toContainText(
    dashboardCopy.kn.acknowledged,
  )
  await page.locator('.db-language select').selectOption('en')
  await expect(page.locator('.db-medications li').filter({ hasText: 'Example B' })).toContainText(
    'Acknowledged',
  )
  await expect(page.locator('.db-stats')).toContainText('1')
  await page
    .locator('.db-next')
    .getByRole('button', { name: 'Defer reminder', exact: true })
    .click()
  await expect(page.locator('.db-announcement')).toHaveText(dashboardCopy.en.deferredNotice)
  await expect(page.locator('.db-medications li[data-verified=false]')).not.toContainText('13:00')
  await expect(page.locator('.db-activity li')).toHaveCount(6)
  await page.locator('.db-scenarios summary').click()
  const states = page.locator('.db-scenarios select')
  await states.selectOption('error')
  await expect(page.getByRole('status').filter({ hasText: dashboardCopy.en.loading })).toBeVisible()
  await expect(page.getByRole('alert')).toHaveText(dashboardCopy.en.error)
  await audit(page)
  await page.screenshot({
    path: 'screenshots/dashboard-error-' + info.project.name + '.png',
    fullPage: true,
  })
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.locator('.db-documents li')).toHaveCount(4)
  await states.selectOption('empty')
  await expect(page.getByRole('heading', { name: dashboardCopy.en.empty })).toBeVisible()
  await expect(page.locator('.db-stat strong')).toHaveText(['0', '0', '0', '0'])
  await audit(page)
  await page.screenshot({
    path: 'screenshots/dashboard-empty-' + info.project.name + '.png',
    fullPage: true,
  })
  await page.getByRole('button', { name: dashboardCopy.en.restore }).click()
  await expect(page.locator('.db-documents li')).toHaveCount(4)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await states.selectOption('error')
  await expect(page.locator('.db-spinner')).toHaveCSS('animation-name', 'none')
})
test('caregiver choice and direct links do not expose records', async ({ page }) => {
  await page.goto('/dashboard/reports')
  await expect(page).toHaveURL(/auth\/login$/)
  await enter(page, 'te', true)
  await expect(page.locator('.db-preview')).toContainText(dashboardCopy.te.caregiverBody)
  await expect(page.locator('.db-documents')).toHaveCount(0)
  expect(
    await page.evaluate(() => JSON.stringify([localStorage, sessionStorage, history.state])),
  ).not.toMatch(/demo-ravi|R-01|Example B|recordedAt/)
})

test('dashboard keyboard navigation and reduced motion retain usable controls', async ({
  page,
}, info) => {
  await enter(page)
  await expect(page.locator('h1')).toHaveText('Hello, Ravi.')
  await page.locator('.db-skip').focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#dashboard-content')).toBeFocused()
  await page
    .locator('.db-next')
    .getByRole('button', { name: 'Acknowledge reminder', exact: true })
    .focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('.db-announcement')).toHaveText(dashboardCopy.en.received)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  if (info.project.name === 'desktop') {
    await page
      .locator('.db-sidebar')
      .getByRole('link', { name: 'AI assistant', exact: true })
      .focus()
    await page.keyboard.press('Enter')
    await expect(page.locator('h1')).toBeFocused()
    await expect(page.locator('h1')).toHaveText('AI assistant')
  } else {
    await page.getByRole('button', { name: 'Open navigation' }).focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('dialog')).toBeVisible()
    await audit(page)
    await page.keyboard.press('Escape')
    await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused()
  }
})
