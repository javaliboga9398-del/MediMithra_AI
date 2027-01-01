import { useSyncExternalStore } from 'react'
import { languages } from '@/features/landing/languages'
export type LanguageCode = (typeof languages)[number]['code']
export const languagePreferenceKey = 'medimitra.language'
const changed = 'medimitra-language'
let memory: LanguageCode = 'en'
export function isLanguage(code: unknown): code is LanguageCode {
  return languages.some((l) => l.code === code)
}
function current(): LanguageCode {
  try {
    const saved = localStorage.getItem(languagePreferenceKey)
    if (isLanguage(saved)) return saved
  } catch {
    /* Memory works when storage is unavailable. */
  }
  return memory
}
export function setLanguage(code: LanguageCode) {
  memory = code
  try {
    localStorage.setItem(languagePreferenceKey, code)
  } catch {
    /* A preference never blocks the journey. */
  }
  window.dispatchEvent(new Event(changed))
}
function subscribe(notify: () => void) {
  const sync = (event: StorageEvent) => {
    if (event.key === languagePreferenceKey || event.key === null) notify()
  }
  window.addEventListener(changed, notify)
  window.addEventListener('storage', sync)
  return () => {
    window.removeEventListener(changed, notify)
    window.removeEventListener('storage', sync)
  }
}
export function useLanguage() {
  return [useSyncExternalStore(subscribe, current, () => 'en' as const), setLanguage] as const
}
