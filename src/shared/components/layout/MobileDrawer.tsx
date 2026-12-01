import Drawer from '@mui/material/Drawer'
import { drawerPaper } from './navigation'
import { SidebarContent } from './SidebarContent'

interface MobileDrawerProps {
  isOpen: boolean
  onClose: () => void
}

/** Temporary drawer with the sidebar content, used below the md breakpoint. */
export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  return (
    <Drawer
      variant="temporary"
      open={isOpen}
      onClose={onClose}
      className="md:hidden"
      slotProps={{ paper: { className: drawerPaper } }}
    >
      <SidebarContent onNavigate={onClose} />
    </Drawer>
  )
}
