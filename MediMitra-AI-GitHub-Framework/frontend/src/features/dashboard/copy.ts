import type { LanguageCode } from '@/i18n/preference'
import { en } from './locales/en'
import { te } from './locales/te'
import { hi } from './locales/hi'
import { ta } from './locales/ta'
import { kn } from './locales/kn'
import { ml } from './locales/ml'
import { mr } from './locales/mr'
import { bn } from './locales/bn'
import type { DashboardCopy } from './locales/en'
export type { DashboardCopy }
export const dashboardCopy: Record<LanguageCode, DashboardCopy> = { en, te, hi, ta, kn, ml, mr, bn }
