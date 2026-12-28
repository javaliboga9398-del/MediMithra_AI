export interface HealthCheck {
  status: 'ok'
  mode: 'mock'
  message: string
}

export class ApiError extends Error {
  readonly code: string
  readonly status?: number
  constructor(message: string, code: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
  }
}

export interface HealthService {
  check(): Promise<HealthCheck>
}
