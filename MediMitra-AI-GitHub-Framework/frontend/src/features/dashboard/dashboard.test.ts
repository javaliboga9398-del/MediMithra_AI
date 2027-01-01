import { describe, it, expect } from 'vitest'
import { languages } from '@/features/landing/languages'
import { dashboardCopy } from './copy'
import { sampleDashboard, updateReminder } from '@/services/mock/dashboard-data'
import { createDashboardService } from '@/services/mock/dashboard'
import { interpolate } from '@/i18n/interpolate'
const scripts = {
  te: /[\u0c00-\u0c7f]/,
  hi: /[\u0900-\u097f]/,
  ta: /[\u0b80-\u0bff]/,
  kn: /[\u0c80-\u0cff]/,
  ml: /[\u0d00-\u0d7f]/,
  mr: /[\u0900-\u097f]/,
  bn: /[\u0980-\u09ff]/,
}
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1])
describe('dashboard locale coverage', () => {
  for (const { code } of languages)
    it(code + ' includes every dashboard key and matching placeholders', () => {
      const t = dashboardCopy[code],
        base = dashboardCopy.en
      expect(Object.keys(t).sort()).toEqual(Object.keys(base).sort())
      for (const key of Object.keys(base) as (keyof typeof base)[]) {
        expect(t[key].trim()).not.toBe('')
        expect(placeholders(t[key])).toEqual(placeholders(base[key]))
        if (code !== 'en') {
          expect(t[key]).not.toBe(base[key])
          expect(t[key]).toMatch(scripts[code])
        }
      }
      expect(interpolate(t.greeting, { name: 'Ravi' })).toContain('Ravi')
    })
})
describe('dashboard mock service', () => {
  it('returns independent sample, empty and failure outcomes and fails closed in real mode', async () => {
    const service = createDashboardService('mock', 0)
    const sample = await service.load('sample'),
      empty = await service.load('empty')
    expect(sample.ok).toBe(true)
    if (sample.ok)
      expect(sample.data.documents.map((d) => d.status)).toEqual([
        'explained',
        'needsReview',
        'processing',
        'uploaded',
      ])
    if (empty.ok)
      expect([
        empty.data.documents,
        empty.data.medications,
        empty.data.activity,
        empty.data.reviews,
      ]).toEqual([[], [], [], []])
    expect(await service.load('error')).toEqual({ ok: false, reason: 'offline' })
    expect(await createDashboardService('real', 0).load('sample')).toEqual({
      ok: false,
      reason: 'unconfigured',
    })
  })
  it('supports cancellation without delivering a stale result', async () => {
    const controller = new AbortController()
    const pending = createDashboardService('mock', 50).load('sample', controller.signal)
    controller.abort()
    await expect(pending).rejects.toMatchObject({ name: 'AbortError' })
  })
  it('never schedules or acknowledges unclear instructions and records no ingestion', () => {
    const data = sampleDashboard()
    const item = data.medications.find((m) => !m.verified)!
    expect(item.time).toBeNull()
    expect(updateReminder(data, item.id, 'acknowledged')).toBe(data)
    const updated = updateReminder(data, 'med-1', 'acknowledged')
    expect(updated.medications.find((m) => m.id === 'med-1')?.status).toBe('acknowledged')
    expect(updated.activity[0]).toMatchObject({
      kind: 'reminderAcknowledged',
      reference: 'Example B',
    })
    expect(data.medications.find((m) => m.id === 'med-1')?.status).toBe('upcoming')
    expect(JSON.stringify(updated)).not.toMatch(/consum|ingest|doseTaken/i)
    expect(updateReminder(updated, 'med-1', 'acknowledged')).toBe(updated)
    expect(sampleDashboard().medications.find((m) => m.id === 'med-1')?.status).toBe('upcoming')
  })
})
