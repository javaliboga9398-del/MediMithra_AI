import { describe, expect, it } from 'vitest'
import { createMockHealthService } from './health-service'
import { ApiError } from '@/services/api/types'

describe('mock health service', () => {
  it('returns deterministic demo data', async () => {
    await expect(createMockHealthService().check()).resolves.toEqual({
      status: 'ok',
      mode: 'mock',
      message: 'Demo services are ready for the frontend foundation.',
    })
  })
  it('returns a typed error scenario', async () => {
    await expect(createMockHealthService({ shouldFail: true }).check()).rejects.toBeInstanceOf(
      ApiError,
    )
  })
})
