import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { PageFallback } from './PageFallback'
import { Topbar } from './Topbar'

/** App shell: fixed top bar + centered page content. */
export function DashboardLayout() {
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <Topbar />

      <main className="px-4 pb-10 pt-20 md:px-6">
        <div className="mx-auto max-w-7xl">
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
    </div>
  )
}
