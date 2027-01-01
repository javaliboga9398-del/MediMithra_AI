export type Role = 'patient' | 'caregiver'
export type DemoIdentity = { id: 'demo-ravi' | 'demo-new'; simulated: true }
export type Preferences = { documents: boolean; whatsapp: boolean; phone: boolean }
export type ConsentEvent = Preferences & {
  role: Role
  subject: DemoIdentity['id']
  acknowledged: true
  recordedAt: string
  simulated: true
}
export type Journey = {
  identity?: DemoIdentity
  role?: Role
  consent?: ConsentEvent
}
export function recordConsent(
  identity: DemoIdentity,
  role: Role,
  choices: Preferences,
): ConsentEvent {
  return {
    ...choices,
    subject: identity.id,
    role,
    acknowledged: true,
    recordedAt: new Date().toISOString(),
    simulated: true,
  }
}
