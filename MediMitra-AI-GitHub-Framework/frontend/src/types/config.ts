export type ApiMode = 'mock' | 'real'

export interface AppConfig {
  apiMode: ApiMode
  apiBaseUrl: string
}

function readApiMode(value: string | undefined): ApiMode {
  if (!value || value === 'mock') return 'mock'
  if (value === 'real') return 'real'
  throw new Error('VITE_API_MODE must be either "mock" or "real".')
}

export function getAppConfig(env: Record<string, string | undefined> = import.meta.env): AppConfig {
  return { apiMode: readApiMode(env.VITE_API_MODE), apiBaseUrl: env.VITE_API_BASE_URL || '/api/v1' }
}
