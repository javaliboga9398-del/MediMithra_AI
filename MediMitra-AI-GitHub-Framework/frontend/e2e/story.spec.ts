import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
const path = '/'

test('all chapters render and the demo menu opens by keyboard', async ({ page }) => {
  await page.goto(path)
  await expect(page.locator('main section')).toHaveCount(12)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Healthcare')
  const menu = page.getByRole('button', { name: 'Open menu' })
  if (await menu.isVisible()) {
    await menu.click()
    await expect(page.getByRole('link', { name: 'How It Works', exact: true })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
  }
  await expect(page.locator('header')).not.toContainText('Our Story')
  await expect(page.locator('#languages,#imaging')).toHaveCount(0)
  const trigger = page.getByRole('button', { name: 'View Demo' })
  await trigger.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await trigger.click()
  await expect(page.getByRole('dialog').locator('video')).toBeVisible()
  await page.getByRole('button', { name: 'Close introduction' }).click()
  await expect(trigger).toBeFocused()
  await page.getByRole('button', { name: /Experience MediMitra/ }).click()
  await page.getByRole('dialog').getByText('Explain a report').click()
  await expect(page).toHaveURL(/#report$/)
  await page.getByRole('button', { name: 'Explained', exact: true }).click()
  await page.locator('#report select').selectOption('te')
  await expect(page.locator('.finding-summary')).toHaveAttribute('lang', 'te')
  await expect(page.locator('.paper')).toContainText('10.2 g/dL')
  await page.locator('#report select').selectOption('en')
  await expect(page.locator('.finding-summary')).toContainText('red blood cells')
})

test('report link, comparison, field and keyboard source lookup', async ({ page }) => {
  await page.goto(path)
  await page.getByRole('button', { name: /Experience MediMitra/ }).click()
  await page.getByRole('dialog').getByText('Explain a report').click()
  await expect(page).toHaveURL(/#report$/)
  const paper = page.locator('.paper')
  await page.getByRole('button', { name: 'Original', exact: true }).click()
  await expect(paper.locator('.finding-summary')).toHaveCount(0)
  await expect(paper).toContainText('240 × 10³/µL')
  await page.getByRole('button', { name: 'Explained', exact: true }).click()
  await expect(paper.locator('.finding-summary')).toHaveCount(1)
  const row = paper.getByRole('button', { name: /Platelets/ })
  await row.focus()
  await page.keyboard.press('Enter')
  await page.getByRole('button', { name: /Explain platelets/ }).click()
  await expect(page.locator('.citation')).toContainText('row 03')
  await expect(page.locator('.citation')).toContainText('240 × 10³/µL')
})

test('reduced motion preserves the timeline, review gate and channel controls', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(path)
  await expect(page.locator('#report .held')).toHaveCSS('position', 'static')
  await expect(page.locator('.paper .finding-summary')).toHaveCount(1)
  await page.getByRole('button', { name: /Afternoon/ }).click()
  await expect(page.locator('.day p')).toContainText('Example B')
  await expect(page.locator('.day')).not.toContainText('Example E')
  await page.getByText('Acknowledge', { exact: true }).click()
  await expect(page.locator('#reminder').getByRole('status')).toContainText('No dose recorded')
  await expect(page.locator('.network button')).toHaveCount(6)
  await page.getByRole('button', { name: 'Safety & Validation Agent' }).click()
  await expect(page.locator('.gate')).toHaveClass(/flag/)
  for (const channel of ['WhatsApp', 'AI phone call', 'Web app']) {
    await page.getByRole('button', { name: channel }).click()
    await expect(page.locator('.device')).toContainText(channel)
    await expect(page.locator('.device')).toContainText('10.2 g/dL')
  }
  await page.getByRole('button', { name: /Experience MediMitra/ }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
})

test('axe scan of the full story', async ({ page }) => {
  await page.goto(path)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running'))
  const scan = await new AxeBuilder({ page }).analyze()
  expect(scan.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([])
})

test('native scroll traverses the story without page or console errors', async ({ page }, info) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await page.goto(path)
  await page.evaluate(() => document.fonts.ready)
  const frames = await page.evaluate(async () => {
    const frames = new Set<string>()
    const height = document.documentElement.scrollHeight
    const pause = () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      )
    for (let y = 0; y < height; y += 120) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await pause()
      frames.add(document.querySelector('.paper')!.getAttribute('data-frame')!)
    }
    return Array.from(frames)
  })
  if (info.project.name === 'desktop') expect(frames).toEqual(['0', '1', '2', '3', '4', '5', '6'])
  await expect(page.locator('footer')).toBeInViewport()
  expect(errors).toEqual([])
})

test('no horizontal overflow across supported widths', async ({ page }, info) => {
  await page.goto(path)
  for (const width of info.project.name === 'mobile' ? [320, 390] : [1440, 1280, 768]) {
    await page.setViewportSize({ width, height: 840 })
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(
      await page.evaluate(() =>
        Array.from(document.querySelectorAll('main button,main h2,header a'))
          .filter(
            (el) =>
              el.getBoundingClientRect().right > innerWidth + 1 ||
              el.getBoundingClientRect().left < -1,
          )
          .map((e) => e.textContent),
      ),
    ).toEqual([])
  }
})

test('explanation preserves its source, range, uncertainty and Telugu context', async ({
  page,
}) => {
  await page.goto('/#report')
  await page.getByRole('button', { name: /Step 4/ }).click()
  await expect(page.locator('.paper')).toContainText('Below this laboratory')
  await page.getByRole('button', { name: /Explain hemoglobin/ }).click()
  const panel = page.getByRole('dialog')
  for (const text of [
    '10.2 g/dL',
    '12.0–15.5 g/dL',
    'row 01',
    'iron',
    'cannot diagnose',
    'further testing',
  ])
    await expect(panel).toContainText(text)
  await panel.getByRole('combobox').selectOption('te')
  await expect(panel).toContainText('హీమోగ్లోబిన్')
  const results = await new AxeBuilder({ page }).include('.finding-dialog').analyze()
  expect(results.violations.map((v) => v.id)).toEqual([])
  await expect(panel).toContainText('10.2 g/dL')
  await page.keyboard.press('Escape')
  await expect(page.locator('.paper .text-link')).toBeFocused()
})
test('document explorer has three keyboard-accessible categories', async ({ page }) => {
  await page.goto('/#documents')
  const area = page.locator('#documents')
  await expect(area).toContainText('Blood count')
  for (const [label, text] of [
    ['Prescriptions', 'Possible overlap'],
    ['Other Records', 'Pathology reports'],
    ['Laboratory', 'Blood count'],
  ]) {
    const option = area.getByRole('button', { name: label })
    await option.focus()
    await page.keyboard.press('Enter')
    await expect(area.locator('article')).toContainText(text)
  }
  await expect(area.locator('button')).toHaveCount(3)
  await expect(area).not.toContainText('Radiology')
  await expect(page.getByText('Future vision')).toHaveCount(0)
})
test('review holds both entries and only verified times reach reminder history', async ({
  page,
}) => {
  await page.goto('/#schedule')
  const area = page.locator('#schedule')
  for (const [label, text] of [
    ['Prescriptions', 'Doctor 2'],
    ['Extract', 'No clear time'],
    ['Verify', 'Missing instructions'],
    ['Day plan', 'Bedtime'],
  ]) {
    await area
      .getByRole('group', { name: 'Prescription steps' })
      .getByRole('button', { name: new RegExp(label) })
      .click()
    await expect(area).toContainText(text)
  }
  await expect(area.locator('.day button')).toHaveCount(4)
  await expect(area.locator('.day')).not.toContainText('Example E')
  await area.getByRole('link', { name: /afternoon reminder/ }).click()
  await page.getByRole('button', { name: 'Remind me later' }).click()
  await expect(page.locator('.history')).toContainText('Deferred')
  await page.getByRole('button', { name: 'Replay reminder' }).click()
  await page.getByRole('button', { name: 'Acknowledge' }).click()
  for (const text of ['Acknowledged', 'Pending verification', 'Upcoming', 'Deferred'])
    await expect(page.locator('.history')).toContainText(text)
  await expect(page.locator('.phone')).not.toContainText('Example E')
})
