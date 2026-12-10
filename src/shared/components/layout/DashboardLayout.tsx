import { Suspense } from 'react'
import Stack from '@mui/material/Stack'
import { Outlet } from 'react-router'
import { Footer } from './Footer'
import { PageFallback } from './PageFallback'
import { Topbar } from './Topbar'

/** App shell: sticky top bar, full-width page content (each page lays out its own sections), footer. */
export function DashboardLayout() {
  return (
    <Stack className="min-h-dvh bg-bg font-sans text-base text-fg">
      <Topbar />

      <Stack component="main" className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </Stack>

      <Footer />
    </Stack>
  )
}