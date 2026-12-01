import { Suspense, useState } from 'react'
import { Outlet } from 'react-router'
import { MobileDrawer } from './MobileDrawer'
import { PageFallback } from './PageFallback'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

/** App shell: permanent sidebar (desktop) / temporary drawer (mobile) + top bar. */
export function DashboardLayout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <Sidebar />
      <MobileDrawer isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
      <Topbar onOpenMenu={() => setIsMobileOpen(true)} />

      <main className="px-4 pb-10 pt-20 md:ml-64 md:px-6">
        <div className="mx-auto max-w-7xl">
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
    </div>
  )
}
