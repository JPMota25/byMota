import Drawer from '@mui/material/Drawer'
import { drawerPaper } from './navigation'
import { SidebarContent } from './SidebarContent'

/** Permanent sidebar, visible from the md breakpoint up. */
export function Sidebar() {
  return (
    <Drawer variant="permanent" className="hidden md:block" slotProps={{ paper: { className: drawerPaper } }}>
      <SidebarContent />
    </Drawer>
  )
}
