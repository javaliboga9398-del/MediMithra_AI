import { english } from './locales/en'
import { telugu } from './locales/te'
import { hi } from './locales/hi'
import { ta } from './locales/ta'
import { kn } from './locales/kn'
import { ml } from './locales/ml'
import { mr } from './locales/mr'
import { bn } from './locales/bn'
import type { LanguageCode } from '@/i18n/preference'
import type { Copy } from './locales/en'
export { english, telugu }
export type { Copy }
export const accountCopy: Record<LanguageCode, Copy> = {
  en: english,
  te: telugu,
  hi,
  ta,
  kn,
  ml,
  mr,
  bn,
}
