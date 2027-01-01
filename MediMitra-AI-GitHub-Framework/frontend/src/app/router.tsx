import { DashboardPage } from '@/features/dashboard/DashboardPage'
import { AuthEntry } from '@/pages/auth-entry'
import { AccountForm } from '@/features/auth/AccountForms'
import { Onboarding } from '@/features/auth/Onboarding'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { PublicLayout } from '@/layouts/public-layout'
import { HomePage } from '@/pages/home-page'
import { NotFoundPage } from '@/pages/not-found-page'
import { LandingPage } from '@/features/landing/LandingPage'

export const router = createBrowserRouter([
  {
    element: <AuthEntry />,
    children: [
      { path: '/auth', element: <Navigate to="/auth/login" replace /> },
      { path: '/auth/login', element: <AccountForm kind="login" /> },
      { path: '/auth/register', element: <AccountForm kind="register" /> },
      { path: '/auth/forgot-password', element: <AccountForm kind="recovery" /> },
      { path: '/onboarding/role', element: <Onboarding step="role" /> },
      { path: '/onboarding/consent', element: <Onboarding step="consent" /> },
      { path: '/onboarding/welcome', element: <Onboarding step="welcome" /> },
      { path: '/onboarding/dashboard-preview', element: <Navigate to="/dashboard" replace /> },
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/dashboard/:section', element: <DashboardPage /> },
    ],
  },
  { path: '/', element: <LandingPage /> },
  {
    element: <PublicLayout />,
    children: [
      { path: '/foundation', element: <HomePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
