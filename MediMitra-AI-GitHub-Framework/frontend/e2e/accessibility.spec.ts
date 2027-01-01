import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('foundation screen has no detected critical accessibility violations', async ({ page }) => {
  await page.goto('/foundation')
  const results = await new AxeBuilder({ page }).analyze()
  expect(
    results.violations
      .filter((violation) => ['critical', 'serious'].includes(violation.impact ?? ''))
      .map((violation) => violation.id),
  ).toEqual([])
})
