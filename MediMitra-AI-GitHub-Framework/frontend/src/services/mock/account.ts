import type { AccountService } from '@/services/api/account'
import { getAppConfig, type ApiMode } from '@/types/config'

// Public test fixtures. Never use them as account credentials.
export const sample = {
  contact: 'ravi@example.test',
  password: 'DemoOnly123!',
  offline: 'offline@example.test',
}
const returning = { ok: true, identity: { id: 'demo-ravi', simulated: true } } as const
export function createAccountService(mode: ApiMode, delay = 500): AccountService {
  async function simulate(contact?: string) {
    if (mode !== 'mock') return { ok: false, reason: 'unconfigured' } as const
    await new Promise((resolve) => setTimeout(resolve, delay))
    if (contact?.toLowerCase() === sample.offline) return { ok: false, reason: 'offline' } as const
  }
  return {
    async login({ contact, password }) {
      const failure = await simulate(contact)
      if (failure) return failure
      return contact.toLowerCase() === sample.contact && password === sample.password
        ? returning
        : { ok: false, reason: 'invalid' }
    },
    async demo() {
      return (await simulate()) ?? returning
    },
    async register({ contact }) {
      return (
        (await simulate(contact)) ?? { ok: true, identity: { id: 'demo-new', simulated: true } }
      )
    },
    async recover(contact) {
      return (await simulate(contact)) ?? { ok: true, simulated: true }
    },
  }
}
export const accountService = createAccountService(getAppConfig().apiMode)
