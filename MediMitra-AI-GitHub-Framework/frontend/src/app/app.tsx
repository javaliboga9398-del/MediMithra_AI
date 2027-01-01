import { useEffect } from 'react'
import { useLanguage } from '@/i18n/preference'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'

export function App() {
  const [language] = useLanguage()
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])
  return <RouterProvider router={router} />
}
