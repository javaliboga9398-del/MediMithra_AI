import { AuthEntry } from '@/pages/auth-entry'
import { createBrowserRouter } from 'react-router-dom'
import { PublicLayout } from '@/layouts/public-layout'
import { HomePage } from '@/pages/home-page'
import { NotFoundPage } from '@/pages/not-found-page'
import { LandingPage } from '@/features/landing/LandingPage'

export const router = createBrowserRouter([
  { path: '/auth', element: <AuthEntry /> },
  { path: '/', element: <LandingPage /> },
  {
    element: <PublicLayout />,
    children: [
      { path: '/foundation', element: <HomePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
