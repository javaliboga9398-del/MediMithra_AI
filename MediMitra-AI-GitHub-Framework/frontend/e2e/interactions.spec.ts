import { languages } from '../src/features/landing/languages'
import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test('both hero links lead to the demo sign-in entry', async ({ page }) => {
  for (const label of ['Explore MediMitra', 'Try Demo']) {
    await page.goto('/')
    await page.getByRole('link', { name: label, exact: true }).first().click()
    await expect(page).toHaveURL(/\/auth\/login$/)
    await expect(page.locator('h1')).toBeFocused()
    await expect(page.locator('main')).toContainText('Demo mode')
    await expect(page.locator('input')).toHaveCount(2)
    await page.getByRole('link', { name: 'Explore the sample report' }).click()
    await expect(page).toHaveURL(/\/#report$/)
    await expect(page.locator('.paper')).toBeInViewport()
  }
})
test('fold opens with native scroll and becomes flat with reduced motion', async ({
  page,
}, info) => {
  await page.goto('/')
  const sheet = page.locator('.fold-sheet')
  await expect(sheet.locator('.fold-panel')).toHaveCount(3)
  if (info.project.name === 'desktop') {
    await expect(page.locator('.fold-top')).not.toHaveCSS('transform', 'none')
    await page.locator('#story').evaluate((e) =>
      scrollTo({
        top: scrollY + e.getBoundingClientRect().bottom - innerHeight,
        behavior: 'instant',
      }),
    )
    await expect
      .poll(() =>
        page
          .locator('.fold-top')
          .evaluate((e) => Math.round(new DOMMatrix(getComputedStyle(e).transform).m22)),
      )
      .toBe(1)
    await expect(sheet).toBeInViewport()
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(sheet.locator('.fold-top')).toHaveCSS('transform', 'none')
  await expect(sheet.locator('.fold-bottom')).toHaveCSS('transform', 'none')
  await expect(sheet).toContainText('Example E')
})
test('comparison responds to arrows, direct choice and pointing', async ({ page }, info) => {
  await page.goto('/#compare')
  await expect(page.getByRole('button', { name: 'Both', exact: true })).toHaveCount(0)
  const slider = page.getByRole('slider')
  const images = page.locator('.wipe img')
  await slider.scrollIntoViewIfNeeded()
  await expect
    .poll(() =>
      images.evaluateAll((imgs) =>
        imgs.map((el) => [
          (el as HTMLImageElement).naturalWidth,
          (el as HTMLImageElement).naturalHeight,
          getComputedStyle(el).transform,
          getComputedStyle(el).objectPosition,
        ]),
      ),
    )
    .toEqual(Array(2).fill([1672, 941, 'none', '86.5% 50%']))

  await slider.press('ArrowRight')
  await expect(slider).toHaveValue('31')
  await page.getByRole('button', { name: 'Before', exact: true }).click()
  await expect(slider).toHaveValue('100')
  await page.getByRole('button', { name: 'After', exact: true }).click()
  await expect(slider).toHaveValue('0')
  await slider.scrollIntoViewIfNeeded()
  const r = (await slider.boundingBox())!
  if (info.project.name === 'mobile')
    await page.touchscreen.tap(r.x + r.width * 0.7, r.y + r.height * 0.5)
  else {
    await page.mouse.move(r.x + 5, r.y + r.height * 0.5)
    await page.mouse.down()
    await page.mouse.move(r.x + r.width * 0.7, r.y + r.height * 0.5, { steps: 10 })
    await page.mouse.up()
  }
  expect(Number(await slider.inputValue())).toBeGreaterThan(55)
})
test('agent selection survives temporary previews and supports keyboard', async ({
  page,
}, info) => {
  await page.goto('/#agents')
  const roles = page.locator('.network button')
  const panel = page.locator('.role-panel')
  await expect(roles).toHaveCount(6)
  expect(
    await roles.evaluateAll((nodes) =>
      nodes.every((el, i) => {
        const r = el.getBoundingClientRect()
        return (
          r.left >= 0 &&
          r.right <= innerWidth &&
          nodes.slice(i + 1).every((other) => {
            const s = other.getBoundingClientRect()
            return r.left >= s.right || r.right <= s.left || r.top >= s.bottom || r.bottom <= s.top
          })
        )
      }),
    ),
  ).toBe(true)
  if (info.project.name === 'mobile') await roles.nth(3).tap()
  else await roles.nth(3).click()
  await expect(panel).toContainText('Safety & Validation Agent')
  await expect(roles.nth(3)).toHaveAttribute('aria-pressed', 'true')
  if (info.project.name === 'desktop') {
    await roles.nth(1).hover()
    await expect(panel).toContainText('Report Analysis Agent')
    await expect(roles.nth(1)).toHaveCSS('scale', '1.5')
    await page.mouse.move(0, 0)
    await expect(panel).toContainText('Safety & Validation Agent')
  }
  await roles.nth(4).press('Space')
  await expect(roles.nth(4)).toHaveAttribute('aria-pressed', 'true')
  await expect(panel).toContainText('Regional Language Agent')
  await expect(panel).toContainText('Input')
  await expect(panel).toContainText('Role')
  await page.getByText('Return to story sequence').click()
  await expect(page.getByText('Following the story')).toBeVisible()
})
test('dashboard concept, simulated chat and pausable call', async ({ page }) => {
  await page.goto('/#channels')
  await expect(page.locator('.device')).toContainText('Dashboard concept')
  await page.getByRole('button', { name: 'WhatsApp' }).click()
  await expect(page.locator('.chat-head')).toContainText('MediMitra AI')
  await expect(page.locator('.bubbles')).toContainText('verify your identity')
  await expect(page.locator('.composer')).toBeVisible()
  await page.getByRole('button', { name: 'AI phone call' }).click()
  const bar = page.locator('.wave b').first()
  await bar.scrollIntoViewIfNeeded()
  await expect(bar).toHaveCSS('animation-play-state', 'running')
  await page.getByRole('button', { name: 'Pause preview' }).click()
  await expect(bar).toHaveCSS('animation-play-state', 'paused')
  await page.getByRole('button', { name: 'Resume preview' }).click()
  await expect(bar).toHaveCSS('animation-play-state', 'running')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.getByRole('button', { name: 'AI phone call' }).click()
  await expect(bar).toHaveCSS('animation-name', 'none')
})
test('footer links, intro accessibility and pointer preferences', async ({ page }, info) => {
  await page.goto('/')
  await page.mouse.move(113, 206)
  const glow = page.locator('.cursor-blush')
  if (info.project.name === 'desktop') await expect(glow).toHaveCSS('opacity', '1')
  else await expect(glow).toBeHidden()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(glow).toBeHidden()
  await page.getByText('View Demo').click()
  await expect(page.locator('dialog.intro')).toHaveCSS('transition-duration', '0s')
  await expect(page.locator('dialog.intro')).toHaveCSS('background-image', /radial-gradient/)
  const film = page.locator('.intro video')
  await expect(film).toHaveAttribute('poster', /introduction-poster.webp$/)
  expect(
    await film.evaluate(async (v: HTMLVideoElement) => {
      const img = new Image()
      img.src = v.poster
      await img.decode()
      return img.naturalWidth
    }),
  ).toBe(1920)
  const scan = await new AxeBuilder({ page }).include('.intro').analyze()
  expect(scan.violations.map((v) => v.id)).toEqual([])
  await page.keyboard.press('Escape')
  const footer = page.locator('footer')
  await expect(footer.getByRole('heading')).toContainText('Understand your health')
  await expect(footer.locator('.curtain')).toBeVisible()
  await footer.getByText('Back to top').click()
  await expect(page.locator('.opening')).toBeInViewport()
  await footer.getByText('Try Demo').click()
  await expect(page).toHaveURL(/\/auth\/login$/)
})

test('plays local footage by keyboard, seeks and pauses on dismissal', async ({ page }) => {
  await page.goto('/')
  const trigger = page.getByRole('button', { name: 'View Demo' })
  await trigger.click()
  const video = page.locator('.intro video')
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.duration)).toBe(42)
  expect(
    await video.evaluate(
      (v: HTMLVideoElement) =>
        v.controls && v.paused && v.videoWidth === 1920 && v.videoHeight === 1080 && !v.error,
    ),
  ).toBe(true)
  await video.focus()
  await page.keyboard.press('Space')
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0)
  await page.keyboard.press('Space')
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true)
  await video.evaluate((v: HTMLVideoElement) => {
    v.currentTime = 35
    v.textTracks[0].mode = 'showing'
  })
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.textTracks[0].cues?.length))
    .toBe(9)
  await video.evaluate((v: HTMLVideoElement) => v.play())
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(35)
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused && !v.error)).toBe(true)
  await trigger.click()
  await video.evaluate((v: HTMLVideoElement) => v.play())
  await page.getByRole('button', { name: 'Close introduction' }).click()
  await expect(trigger).toBeFocused()
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused && !v.error)).toBe(true)
})
test('report details and stage seven share translations in all eight languages', async ({
  page,
}, info) => {
  await page.goto('/#report')
  await page.getByRole('button', { name: 'Explained', exact: true }).click()
  const stage = page.locator('#report').getByRole('combobox')
  await expect(stage.locator('option')).toHaveCount(8)
  if (info.project.name === 'desktop') {
    await stage.click()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
  } else {
    await stage.tap()
    await stage.selectOption('te')
  }
  await expect(stage).toHaveValue('te')
  await expect(page.locator('.finding-summary')).toHaveAttribute('lang', 'te')
  const study = page.locator('.paper')
  await study.locator('.text-link').click()
  const dialog = page.locator('.finding-dialog')
  const choice = dialog.getByRole('combobox')
  await expect(choice).toHaveValue('te')
  for (const { code, copy } of languages) {
    await choice.selectOption(code)
    await expect(choice).toHaveValue(code)
    await expect(dialog).toHaveAttribute('lang', code)
    await expect(choice).toHaveAccessibleName(copy.language)
    await expect(dialog.locator('.explanation p')).toHaveText(Object.values(copy.findings.Hgb))
    await expect(dialog).not.toContainText(/unavailable|undefined/)
    await expect(dialog).toContainText(copy['Below'])
    await expect(dialog).toContainText('R-01')
    await expect(dialog).toContainText('10.2 g/dL')
    await expect(dialog).toContainText('12.0–15.5 g/dL')
    expect(await dialog.evaluate((e) => e.scrollWidth <= e.clientWidth + 1)).toBe(true)
  }
  await page.keyboard.press('Escape')
  await expect(stage).toHaveValue('bn')
  await expect(page.locator('.finding-summary')).toContainText('হিমোগ্লোবিন')
  for (const { code, copy, nativeName } of languages) {
    await stage.selectOption(code)
    await expect(stage).toHaveValue(code)
    await expect(stage.locator('option:checked')).toContainText(nativeName)
    await expect(stage).toHaveAccessibleName(copy.language)
    await expect(page.locator('.finding-summary')).toHaveText(copy.findings.Hgb.meaning)
    await expect(page.locator('.finding-summary')).toHaveAttribute('lang', code)
    await expect(study).toContainText('10.2 g/dL')
    await expect(study).toContainText('12.0–15.5 g/dL')
    await expect(page.locator('#report')).not.toContainText(/unavailable|undefined/)
    expect(
      await page.evaluate(() =>
        [
          document.documentElement,
          ...document.querySelectorAll('#report,.paper,.field button,.language-control'),
        ].every((el) => el.scrollWidth <= el.clientWidth + 1),
      ),
    ).toBe(true)
  }
  await stage.selectOption('en')
  await expect(page.locator('.finding-summary')).toContainText('red blood cells')
})
