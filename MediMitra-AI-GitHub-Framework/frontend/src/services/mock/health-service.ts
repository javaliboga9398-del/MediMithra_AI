import { ApiError, type HealthCheck, type HealthService } from '@/services/api/types'

export interface MockHealthOptions {
  shouldFail?: boolean
}

export function createMockHealthService(options: MockHealthOptions = {}): HealthService {
  return {
    async check(): Promise<HealthCheck> {
      if (options.shouldFail)
        throw new ApiError('The demo health check could not be completed.', 'MOCK_HEALTH_FAILURE')
      return {
        status: 'ok',
        mode: 'mock',
        message: 'Demo services are ready for the frontend foundation.',
      }
    },
  }
}
