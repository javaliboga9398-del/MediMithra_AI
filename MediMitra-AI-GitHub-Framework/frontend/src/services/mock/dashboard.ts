import type { DashboardService } from '@/services/api/dashboard'
import type { ApiMode } from '@/types/config'
import { getAppConfig } from '@/types/config'
import { sampleDashboard } from './dashboard-data'
export function createDashboardService(mode: ApiMode, delay = 400): DashboardService {
  return {
    async load(scenario, signal) {
      await new Promise<void>((resolve, reject) => {
        if (signal?.aborted) {
          reject(new DOMException('Aborted', 'AbortError'))
          return
        }
        const stop = () => {
          clearTimeout(timer)
          reject(new DOMException('Aborted', 'AbortError'))
        }
        const timer = setTimeout(() => {
          signal?.removeEventListener('abort', stop)
          resolve()
        }, delay)
        signal?.addEventListener('abort', stop, { once: true })
      })
      if (mode !== 'mock') return { ok: false, reason: 'unconfigured' }
      if (scenario === 'error') return { ok: false, reason: 'offline' }
      return { ok: true, data: sampleDashboard(scenario === 'empty') }
    },
  }
}
export const dashboardService = createDashboardService(getAppConfig().apiMode)
