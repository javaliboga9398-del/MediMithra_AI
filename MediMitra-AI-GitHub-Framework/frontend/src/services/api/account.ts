import type { DemoIdentity } from '@/types/account'

export type AccountFailure = 'invalid' | 'offline' | 'unconfigured'
type Failure = { ok: false; reason: AccountFailure }
type Entry = Failure | { ok: true; identity: DemoIdentity }
export type Credentials = { contact: string; password: string }

// Local UI contract only. No server routes or session format have been agreed.
export interface AccountService {
  login(input: Credentials): Promise<Entry>
  register(input: Credentials & { fullName: string }): Promise<Entry>
  demo(): Promise<Entry>
  recover(contact: string): Promise<Failure | { ok: true; simulated: true }>
}
