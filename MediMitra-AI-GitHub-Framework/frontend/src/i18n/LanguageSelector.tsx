import { languages } from '@/features/landing/languages'
import { useLanguage, type LanguageCode } from './preference'
export function LanguageSelector({
  label,
  showEnglish = false,
  value,
  onChange,
}: {
  label: string
  showEnglish?: boolean
  value?: LanguageCode
  onChange?: (code: LanguageCode) => void
}) {
  const [code, choose] = useLanguage()
  return (
    <select
      aria-label={label}
      value={value ?? code}
      onChange={(e) => {
        const option = languages.find((l) => l.code === e.target.value)
        if (option) (onChange ?? choose)(option.code)
      }}
    >
      {languages.map((l) => (
        <option lang={l.code} key={l.code} value={l.code}>
          {l.nativeName}
          {showEnglish && l.code !== 'en' ? ' — ' + l.englishName : ''}
        </option>
      ))}
    </select>
  )
}
