import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { accountCopy } from '../src/features/auth/copy'
import { languages } from '../src/features/landing/languages'
async function fits(page: Page) {
  await page.evaluate(() => document.fonts.ready)
  const overflow = await page.locator('.ac-body').evaluate((body) =>
    [body, ...body.querySelectorAll('button,a,small,input,label,h1,p,select')]
      .filter((e) => {
        const r = e.getBoundingClientRect()
        return r.left < -1 || r.right > innerWidth + 1 || e.scrollWidth > e.clientWidth + 1
      })
      .map((e) => e.outerHTML.slice(0, 100)),
  )
  expect(overflow).toEqual([])
}
async function audit(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([])
}
for (const { code } of languages) {
  const t = accountCopy[code]
  test(
    code + ' complete account journey, translated errors, recovery and consent at five widths',
    async ({ page }, info) => {
      test.setTimeout(60000)
      const widths = info.project.name === 'desktop' ? [1440, 1280, 768] : [390, 320]
      async function layouts() {
        const initial = page.viewportSize()!
        for (const width of widths) {
          await page.setViewportSize({ width, height: 900 })
          await fits(page)
        }
        await page.setViewportSize(initial)
      }
      await page.goto('/auth/login')
      await page.locator('select').selectOption(code)
      await expect(page.locator('select option')).toHaveCount(8)
      await expect(page.locator('h1')).toHaveText(t.login)
      await expect(page.locator('html')).toHaveAttribute('lang', code)
      await page.evaluate(() => document.fonts.ready)
      await audit(page)
      await layouts()
      await page.screenshot({
        path: 'screenshots/multilingual-' + code + '-login-' + info.project.name + '.png',
        fullPage: true,
      })
      await page.locator('.ac-switch a').click()
      await expect(page.locator('h1')).toHaveText(t.register)
      await page.locator('.ac-primary').click()
      await expect(page.locator('#password-info')).toHaveText(t.required)
      await expect(page.locator('#fullName-info')).toHaveText(t.required)
      await layouts()
      await page.fill('#fullName', 'Demo Person')
      await page.fill('#contact', 'demo@example.test')
      await page.fill('#password', 'DemoOnly123!')
      await page.fill('#confirmation', 'different')
      await page.locator('.ac-primary').click()
      await expect(page.locator('#confirmation-info')).toHaveText(t.mismatch)
      await page.fill('#confirmation', 'DemoOnly123!')
      await page.locator('.ac-primary').click()
      await expect(page.locator('h1')).toHaveText(t.role)
      await layouts()
      await expect(page.locator('main')).toContainText(t.registered)
      await page.getByRole('radio').first().check()
      await page.locator('.ac-primary').click()
      await expect(page.locator('h1')).toHaveText(t.consent)
      await expect(page.locator('main')).toContainText(t.accessNote)
      await expect(page.locator('main')).toContainText(t.safety)
      await expect(page.locator('main')).toContainText(t.policies)
      await expect(page.locator('input:checked')).toHaveCount(0)
      await audit(page)
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 })
        await fits(page)
      }
      await page.screenshot({
        path: 'screenshots/multilingual-' + code + '-consent-' + info.project.name + '.png',
        fullPage: true,
      })
      await page.locator('.ac-ack input').check()
      await page.locator('.ac-primary').click()
      await expect(page.locator('h1')).toHaveText(t.welcome)
      await layouts()
      await page.locator('.ac-inline a').first().click()
      await expect(page.locator('h1')).toHaveText(t.consent)
      await expect(page.locator('select')).toHaveValue(code)
      await page.reload()
      await expect(page.locator('h1')).toHaveText(t.login)
      await expect(page.locator('select')).toHaveValue(code)
      await page.locator('.ac-field a').click()
      await expect(page.locator('h1')).toHaveText(t.recovery)
      await layouts()
      await page.fill('#contact', 'demo@example.test')
      await page.locator('.ac-primary').click()
      await expect(page.getByRole('status')).toHaveText(t.unsent)
    },
  )
}
test('language changes keep typed values, translated errors, role and consent choices', async ({
  page,
}) => {
  await page.goto('/auth/register')
  await page.fill('#fullName', 'Demo Person')
  await page.fill('#contact', 'demo@example.test')
  await page.fill('#password', 'DemoOnly123!')
  await page.fill('#confirmation', 'wrong')
  await page.locator('.ac-primary').click()
  for (const code of ['hi', 'ta', 'kn', 'ml', 'mr', 'bn', 'te', 'en'] as const) {
    await page.locator('select').selectOption(code)
    await expect(page.locator('#fullName')).toHaveValue('Demo Person')
    await expect(page.locator('#password')).toHaveValue('DemoOnly123!')
    await expect(page.locator('#confirmation-info')).toHaveText(accountCopy[code].mismatch)
    await fits(page)
  }
  await page.fill('#confirmation', 'DemoOnly123!')
  await page.locator('.ac-primary').click()
  await page.getByRole('radio').last().check()
  await page.locator('.ac-primary').click()
  await page.getByRole('checkbox').nth(2).check()
  await page.locator('select').selectOption('ml')
  await expect(page.getByRole('checkbox').nth(2)).toBeChecked()
  await page.locator('.ac-ack input').check()
  await page.locator('.ac-primary').click()
  await expect(page.locator('.ac-summary')).toContainText(accountCopy.ml.caregiver)
  await page.locator('select').selectOption('hi')
  await expect(page.locator('.ac-summary')).toContainText(accountCopy.hi.accessNote)
})
test('landing selection follows into accounts, survives reload and returns to report', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#report')
  await page.getByRole('button', { name: 'Explained', exact: true }).click()
  await page.locator('#report select').selectOption('kn')
  await page.getByRole('link', { name: 'Explore MediMitra', exact: true }).first().click()
  await expect(page.locator('h1')).toHaveText(accountCopy.kn.login)
  await page.reload()
  await expect(page.locator('select')).toHaveValue('kn')
  await page.locator('.ac-report').click()
  await expect(page.locator('#report select')).toHaveValue('kn')
})
