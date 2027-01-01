import { en } from './locales/en'
import { te } from './locales/te'
import { hi } from './locales/hi'
import { ta } from './locales/ta'
import { kn } from './locales/kn'
import { ml } from './locales/ml'
import { mr } from './locales/mr'
import { bn } from './locales/bn'

export const languages = [
  { code: 'en', nativeName: 'English', englishName: 'English', copy: en },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu', copy: te },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', copy: hi },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil', copy: ta },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada', copy: kn },
  { code: 'ml', nativeName: 'മലയാളം', englishName: 'Malayalam', copy: ml },
  { code: 'mr', nativeName: 'मराठी', englishName: 'Marathi', copy: mr },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali', copy: bn },
] as const
export type Language = (typeof languages)[number]
