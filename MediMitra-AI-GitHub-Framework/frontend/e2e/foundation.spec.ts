import { expect, test } from '@playwright/test'

test('foundation screen works at desktop and mobile sizes', async ({ page }) => {
  await page.goto('/foundation')
  await expect(page.getByRole('heading', { name: /clearer healthcare support/i })).toBeVisible()
  await expect(page.getByText('Mock service online')).toBeVisible()
  await expect(page.getByText('Demo mode')).toBeVisible()
  await expect(page.locator('body')).toHaveCSS('overflow-x', 'visible')
})

test('foundation controls have accessible names', async ({ page }) => {
  await page.goto('/foundation')
  await expect(page.getByRole('button', { name: /view foundation status/i })).toBeVisible()
  await expect(page.getByRole('link', { name: /medimitra ai home/i })).toBeVisible()
})
