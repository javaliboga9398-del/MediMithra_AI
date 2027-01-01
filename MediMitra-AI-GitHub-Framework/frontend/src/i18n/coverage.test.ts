import { describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { accountCopy, english } from '@/features/auth/copy'
import { languages } from '@/features/landing/languages'
import { useLanguage, setLanguage, languagePreferenceKey } from './preference'
import { interpolate } from './interpolate'
const keys = Object.keys(english) as (keyof typeof english)[]
const tokens = (s: string) => Array.from(s.matchAll(/\{(\w+)\}/g), (m) => m[1]).sort()
const scripts = {
  te: /[\u0c00-\u0c7f]/,
  hi: /[\u0900-\u097f]/,
  ta: /[\u0b80-\u0bff]/,
  kn: /[\u0c80-\u0cff]/,
  ml: /[\u0d00-\u0d7f]/,
  mr: /[\u0900-\u097f]/,
  bn: /[\u0980-\u09ff]/,
}
describe('account locale resources', () => {
  for (const { code } of languages)
    it(code + ' has complete, nonempty, translated resources and matching interpolation', () => {
      const copy = accountCopy[code]
      expect(Object.keys(copy).sort()).toEqual([...keys].sort())
      for (const key of keys) {
        expect(copy[key].trim()).not.toBe('')
        expect(tokens(copy[key])).toEqual(tokens(english[key]))
        expect(copy[key]).not.toMatch(/auth\.|onboarding\.|undefined|not available/i)
        if (code !== 'en') {
          expect(copy[key]).not.toBe(english[key])
          expect(copy[key]).toMatch(scripts[code])
        }
      }
      expect(interpolate(copy.networkHint, { contact: 'offline@example.test' })).toContain(
        'offline@example.test',
      )
    })
  it('updates subscribers, saves only the preference and accepts a storage event', () => {
    const { result, unmount } = renderHook(() => useLanguage())
    act(() => setLanguage('kn'))
    expect(result.current[0]).toBe('kn')
    expect(localStorage.getItem(languagePreferenceKey)).toBe('kn')
    act(() => {
      localStorage.setItem(languagePreferenceKey, 'bn')
      window.dispatchEvent(new StorageEvent('storage', { key: languagePreferenceKey }))
    })
    expect(result.current[0]).toBe('bn')
    act(() => {
      localStorage.setItem(languagePreferenceKey, 'unknown')
      setLanguage('en')
    })
    expect(result.current[0]).toBe('en')
    unmount()
  })
  it('continues in memory when storage is blocked', () => {
    const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw Error('blocked')
    })
    const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw Error('blocked')
    })
    const { result, unmount } = renderHook(() => useLanguage())
    act(() => setLanguage('ml'))
    expect(result.current[0]).toBe('ml')
    act(() => setLanguage('en'))
    unmount()
    get.mockRestore()
    set.mockRestore()
  })
})
