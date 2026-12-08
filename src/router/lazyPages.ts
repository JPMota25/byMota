import { lazy } from 'react'

// Each page is its own chunk; DashboardLayout suspends while it loads.
export const DashboardPage = lazy(() => import('../pages/dashboard'))
export const LabsPage = lazy(() => import('../pages/labs'))
export const NotFoundPage = lazy(() => import('../pages/not-found'))
