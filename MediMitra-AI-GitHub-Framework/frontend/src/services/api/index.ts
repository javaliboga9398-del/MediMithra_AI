import { getAppConfig } from '@/types/config'
import { ApiError, type HealthService } from './types'
import { createMockHealthService } from '@/services/mock/health-service'

export function createHealthService(): HealthService {
  const config = getAppConfig()
  if (config.apiMode === 'mock') return createMockHealthService()
  throw new ApiError(
    'Real API mode is not configured for this foundation milestone.',
    'REAL_API_NOT_IMPLEMENTED',
  )
}
