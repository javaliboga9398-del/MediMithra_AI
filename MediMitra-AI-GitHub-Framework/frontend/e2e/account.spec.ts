import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { telugu } from '../src/features/auth/copy'

async function audit(page: Page) {
  await page.evaluate(() => document.fonts.ready)
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations.map(({ id, nodes }) => [id, nodes.map((n) => n.target)])).toEqual([])
}
async function demo(page: Page) {
  await page.goto('/auth/login')
  await page.getByRole('button', { name: 'Continue with demo profile' }).click()
  await expect(page.locator('h1')).toHaveText('How will you use MediMitra?')
}

test('login validates, toggles visibility and distinguishes invalid credentials and simulated outage', async ({
  page,
}) => {
  await page.goto('/auth')
  await expect(page.locator('h1')).toHaveText('Welcome back')
  const login = page.getByRole('button', { name: 'Log in' })
  await login.click()
  await expect(page.locator('#contact')).toBeFocused()
  await expect(page.locator('[aria-invalid=true]')).toHaveCount(2)
  await page.fill('#contact', 'bad@')
  await page.fill('#password', 'SampleOnly1')
  await page.getByRole('button', { name: 'Show password' }).click()
  await expect(page.locator('#password')).toHaveAttribute('type', 'text')
  await page.getByRole('button', { name: 'Hide password' }).click()
  await expect(page.locator('#password')).toHaveAttribute('type', 'password')
  await login.click()
  await expect(page.locator('#contact-info')).toContainText('10-digit')
  await page.fill('#contact', 'ravi@example.test')
  await login.click()
  await expect(page.getByRole('alert')).toContainText('don’t match')
  await page.fill('#contact', 'offline@example.test')
  await login.click()
  await expect(page.getByRole('alert')).toContainText('Simulated connection error')
  await expect(login).toBeEnabled()
})

test('synthetic login by keyboard, patient journey with no optional permissions and no saved credentials', async ({
  page,
}) => {
  const requests: string[] = []
  const output: string[] = []
  page.on('request', (r) => requests.push(r.url() + (r.postData() ?? '')))
  page.on('console', (m) => output.push(m.text()))
  await page.goto('/auth/login')
  await audit(page)
  await page.locator('summary').click()
  await expect(page.locator('details')).toContainText('ravi@example.test')
  await page.fill('#contact', 'ravi@example.test')
  await page.fill('#password', 'DemoOnly123!')
  await page.keyboard.press('Enter')
  await expect(page.locator('#password')).toBeDisabled()
  await expect(page.locator('h1')).toHaveText('How will you use MediMitra?')
  await expect(page.locator('h1')).toBeFocused()
  await expect(page.locator('.ac-primary')).toBeDisabled()
  await page.keyboard.press('Tab')
  const radio = page.getByRole('radio', { name: /Patient/ })
  await expect(radio).toBeFocused()
  await page.keyboard.press('Space')
  await expect(radio).toBeChecked()
  await audit(page)
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(page.locator('h1')).toHaveText('Consent & privacy')
  await expect(page.getByRole('checkbox')).toHaveCount(4)
  await expect(page.locator('input:checked')).toHaveCount(0)
  await expect(page.locator('.ac-primary')).toBeDisabled()
  await audit(page)
  await page.keyboard.press('Tab')
  await page.keyboard.press('Space')
  await expect(page.locator('input:checked')).toHaveCount(1)
  await page.locator('.ac-primary').click()
  await expect(page.locator('h1')).toHaveText('Welcome to MediMitra AI.')
  await expect(page.locator('.ac-summary')).toContainText('Patient')
  await audit(page)
  await page.getByRole('link', { name: 'Go to Dashboard' }).click()
  await expect(page.locator('h1')).toHaveText('Hello, Ravi.')
  await expect(page.locator('main')).toContainText('Fictional records and simulated activity')
  await audit(page)
  const storage = await page.evaluate(() =>
    JSON.stringify([localStorage, sessionStorage, document.cookie, location.href, history.state]),
  )
  expect([storage, ...requests, ...output].join(' ')).not.toMatch(
    /DemoOnly123|ravi(@|%40)example|demo-ravi/,
  )
  await page.reload()
  await expect(page).toHaveURL(/auth\/login$/)
  await expect(page.locator('#password')).toHaveValue('')
})

test('registration validates all fields, confirms passwords and hands off only a synthetic identity', async ({
  page,
}) => {
  await page.goto('/auth/login')
  await page.getByRole('link', { name: 'Create an account' }).click()
  await expect(page.locator('h1')).toHaveText('Create an account')
  await audit(page)
  const submit = page.locator('.ac-primary')
  await submit.click()
  await expect(page.locator('.ac-error')).toHaveCount(4)
  await page.fill('#fullName', '2')
  await page.fill('#contact', '12345')
  await page.fill('#password', 'short')
  await page.fill('#confirmation', 'different')
  await submit.click()
  await expect(page.locator('#fullName')).toBeFocused()
  await expect(page.locator('.ac-error')).toHaveCount(4)
  await expect(page.locator('#confirmation-info')).toContainText('do not match')
  await audit(page)
  await page.fill('#fullName', 'Demo Person')
  await page.fill('#contact', 'offline@example.test')
  await page.fill('#password', 'Fictional123')
  await page.fill('#confirmation', 'Fictional123')
  await submit.click()
  await expect(page.getByRole('alert')).toContainText('connection error')
  await page.fill('#contact', '9000000000')
  await submit.click()
  await expect(page.locator('main')).toContainText('No account was created')
  await expect(page.locator('input[type=password]')).toHaveCount(0)
  expect(
    await page.evaluate(() =>
      JSON.stringify([location.href, history.state, localStorage, sessionStorage]),
    ),
  ).not.toMatch(/Fictional123|Demo Person|9000000000/)
  await page.goBack()
  await expect(page.locator('#password')).toHaveValue('')
  await page.goForward()
  await expect(page).toHaveURL(/auth\/login$/)
})

test('caregiver choice grants no access, permissions can be reviewed and changing roles clears them', async ({
  page,
}) => {
  await demo(page)
  await page.getByRole('radio').first().focus()
  await page.keyboard.press('ArrowRight')
  const caregiver = page.getByRole('radio', { name: /Caregiver/ })
  await expect(caregiver).toBeChecked()
  const next = page.locator('.ac-primary')
  await next.click()
  await page.getByRole('checkbox', { name: /WhatsApp/ }).check()
  await expect(next).toBeDisabled()
  await page.getByRole('checkbox').first().check()
  await next.click()
  await expect(page.locator('.ac-summary')).toContainText('Caregiver')
  await expect(page.locator('.ac-summary')).toContainText('no access to records')
  await page.getByRole('link', { name: 'Review my choices' }).click()
  await expect(page.getByRole('checkbox', { name: /WhatsApp/ })).toBeChecked()
  await expect(page.locator('input:checked')).toHaveCount(2)
  await page.getByRole('link', { name: 'Back', exact: true }).click()
  await expect(caregiver).toBeChecked()
  await page.getByRole('radio').first().check()
  await next.click()
  await expect(page.locator('input:checked')).toHaveCount(0)
  await page.getByRole('link', { name: 'Decline and exit' }).click()
  await expect(page.locator('.opening')).toBeVisible()
  await page.goBack()
  await expect(page).toHaveURL(/auth\/login$/)
})

test('recovery explicitly simulates delivery and supports returning to login', async ({ page }) => {
  await page.goto('/auth/login')
  await page.getByRole('link', { name: 'Forgot password?' }).click()
  await expect(page.locator('h1')).toHaveText('Forgot your password?')
  await audit(page)
  await page.fill('#contact', '9000000000')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('status')).toContainText('No email, text or code was sent')
  await expect(page.locator('input')).toHaveCount(0)
  await page.getByRole('link', { name: 'Back to login' }).click()
  await expect(page).toHaveURL(/auth\/login$/)
})

test('Telugu errors, preserved language and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/auth/login')
  await page.getByRole('combobox').selectOption('te')
  await expect(page.locator('main')).toHaveAttribute('lang', 'te')
  await expect(page.locator('.ac-page')).toHaveCSS('animation-name', 'none')
  await page.locator('.ac-primary').click()
  await expect(page.locator('#password-info')).toHaveText(telugu.required)
  await page.locator('.ac-secondary').click()
  await expect(page.locator('h1')).toHaveText(telugu.role)
  await page.getByRole('radio').first().check()
  await page.locator('.ac-primary').click()
  await expect(page.locator('h1')).toHaveText(telugu.consent)
  await audit(page)
})

test('account pages and field errors fit small phones, tablets, laptops and desktop widths', async ({
  page,
}, info) => {
  const sizes =
    info.project.name === 'desktop'
      ? [
          [1440, 900],
          [1280, 720],
          [768, 1024],
        ]
      : [
          [390, 844],
          [320, 640],
        ]
  async function fits() {
    await page.evaluate(() => document.fonts.ready)
    expect(
      await page.locator('.ac-body').evaluate((body) =>
        [body, ...body.querySelectorAll('input,button,a,select,small,h1,label,p')].every((el) => {
          const r = el.getBoundingClientRect()
          return r.left >= -1 && r.right <= innerWidth + 1 && el.scrollWidth <= el.clientWidth + 1
        }),
      ),
    ).toBe(true)
  }
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height })
    await page.goto('/auth/register')
    await page.locator('.ac-primary').click()
    await expect(page.locator('small')).toHaveCount(4)
    await fits()
    await page.locator('.ac-switch a').click()
    await expect(page.locator('#contact')).toBeVisible()
    await fits()
    await page.locator('.ac-secondary').click()
    await page.getByRole('radio').first().check()
    await fits()
    await page.locator('.ac-primary').click()
    await expect(page.getByRole('checkbox')).toHaveCount(4)
    await fits()
    await page.locator('select').selectOption('te')
    await fits()
    await page.locator('.ac-ack input').check()
    await page.locator('.ac-primary').click()
    await expect(page.locator('h1')).toHaveText(telugu.welcome)
    await fits()
  }
})
