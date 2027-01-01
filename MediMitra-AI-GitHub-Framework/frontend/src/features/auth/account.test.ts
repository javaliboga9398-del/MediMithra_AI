import { describe, it, expect } from 'vitest'
import { createAccountService, sample } from '@/services/mock/account'
import { recordConsent } from '@/types/account'
import { validate } from './validation'
import { english, telugu } from './copy'

const fields = {
  contact: sample.contact,
  password: sample.password,
  fullName: 'రవి కుమార్',
  confirmation: sample.password,
}
describe('demo account', () => {
  it('accepts Telugu names, email addresses and ten-digit Indian mobile numbers', () => {
    expect(validate('register', fields)).toEqual({})
    expect(validate('register', { ...fields, contact: '9000000000' })).toEqual({})
  })
  it('validates only the fields collected for each form', () => {
    const empty = { fullName: '', contact: ' ', password: '', confirmation: '' }
    expect(validate('register', empty)).toEqual({
      fullName: 'required',
      contact: 'required',
      password: 'required',
      confirmation: 'required',
    })
    expect(validate('login', empty)).toEqual({ contact: 'required', password: 'required' })
    expect(validate('recovery', empty)).toEqual({ contact: 'required' })
  })
  it('rejects malformed contacts and weak or inconsistent credentials', () => {
    for (const contact of [
      'a@b',
      '..@example.test',
      'test@test..com',
      '5000000000',
      '900000000',
      '90000000000',
    ]) {
      expect(validate('recovery', { ...fields, contact })).toEqual({ contact: 'badContact' })
    }
    for (const password of ['1234567890', 'longpassword', 'abc123']) {
      expect(validate('register', { ...fields, password, fullName: 'Ravi123' })).toEqual({
        password: 'weak',
        confirmation: 'mismatch',
        fullName: 'badName',
      })
    }
  })
  it('never echoes submitted profile data or creates a reusable login', async () => {
    const service = createAccountService('mock', 0)
    const registration = { ...fields, contact: 'new@example.test' }
    expect(await service.register(registration)).toEqual({
      ok: true,
      identity: { id: 'demo-new', simulated: true },
    })
    expect(await service.login(registration)).toEqual({ ok: false, reason: 'invalid' })
    expect(await service.login(fields)).toEqual(await service.demo())
    expect(await service.recover(sample.offline)).toEqual({ ok: false, reason: 'offline' })
  })
  it('fails closed outside mock mode for every account action', async () => {
    const service = createAccountService('real')
    for (const result of await Promise.all([
      service.demo(),
      service.login(fields),
      service.register(fields),
      service.recover(sample.contact),
    ])) {
      expect(result).toEqual({ ok: false, reason: 'unconfigured' })
    }
  })
  it('timestamps separate choices against a synthetic subject', () => {
    const choices = { documents: false, whatsapp: true, phone: false }
    const event = recordConsent({ id: 'demo-ravi', simulated: true }, 'caregiver', choices)
    expect(event).toEqual({
      ...choices,
      role: 'caregiver',
      acknowledged: true,
      subject: 'demo-ravi',
      simulated: true,
      recordedAt: new Date(event.recordedAt).toISOString(),
    })
  })
  it('provides Telugu text for every account key', () => {
    for (const key of Object.keys(english) as (keyof typeof english)[])
      expect(telugu[key]).toMatch(/[\u0C00-\u0C7F]/)
  })
})
