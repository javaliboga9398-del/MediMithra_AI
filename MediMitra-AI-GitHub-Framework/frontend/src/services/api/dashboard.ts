import type { DashboardResult, DemoScenario } from '@/types/dashboard'
// Local view contract. Backend paths and response schemas await agreement.
export interface DashboardService {
  load(scenario: DemoScenario, signal?: AbortSignal): Promise<DashboardResult>
}
