import { createBrowserRouter } from 'react-router'
import { DashboardLayout } from '../shared/components/layout/DashboardLayout'
import { DashboardPage, LabsPage, NotFoundPage } from './lazyPages'
import { paths } from './routes'

export const router = createBrowserRouter([
  {
    path: paths.dashboard,
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: paths.labs, element: <LabsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
