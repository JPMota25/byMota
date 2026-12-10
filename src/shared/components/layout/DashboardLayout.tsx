import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { Footer } from './Footer'
import { PageFallback } from './PageFallback'
import { Topbar } from './Topbar'

/** App shell: sticky top bar, full-width page content (each page lays out its own sections), footer. */
export function DashboardLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-bg font-sans text-base text-fg">
      <Topbar />

      <main className="flex flex-1 flex-col">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}
