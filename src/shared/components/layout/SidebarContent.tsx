import { Link, useLocation } from 'react-router'
import Chip from '@mui/material/Chip'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
import { navItems, paths } from '../../../router/routes'
import { useLocale } from '../../i18n/useLocale'
import { StatusDot } from '../StatusDot'
import { isNavItemActive } from './navigation'

interface SidebarContentProps {
  /** Called after a link is clicked (closes the mobile drawer). */
  onNavigate?: () => void
}

/** Sidebar body: logo, navigation and availability badge. */
export function SidebarContent({ onNavigate }: SidebarContentProps) {
  const { t } = useLocale()
  const { pathname, hash } = useLocation()

  return (
    <div className="flex h-full flex-col">
      <Link to={paths.dashboard} onClick={onNavigate} className="flex h-16 items-center gap-3 px-5">
        <span className="grid size-8 place-items-center rounded-lg bg-primary font-mono text-sm font-bold text-bg">
          bM
        </span>
        <span className="text-lg font-semibold tracking-tight text-fg">byMota</span>
      </Link>

      <Typography className="px-5 pb-2 pt-4 text-[11px] font-semibold uppercase tracking-wider text-muted">
        {t.nav.section}
      </Typography>

      <List component="nav" aria-label={t.nav.section} className="flex-1 px-3 py-0">
        {navItems.map((item) => {
          const isActive = isNavItemActive(item, pathname, hash)
          const Icon = item.icon
          return (
            <ListItemButton
              key={item.labelKey}
              component={Link}
              to={{ pathname: item.path, hash: item.hash ? `#${item.hash}` : '' }}
              onClick={onNavigate}
              selected={isActive}
              aria-current={isActive ? 'page' : undefined}
              className={`mb-0.5 rounded-lg px-3 py-1.5 ${
                isActive ? 'bg-primary/10 text-primary' : 'text-muted hover:bg-fg/5 hover:text-fg'
              }`}
            >
              <ListItemIcon className="min-w-9 text-inherit">
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary={t.nav[item.labelKey]} slotProps={{ primary: { className: 'text-sm font-medium' } }} />
              {item.soon && (
                <Chip label={t.nav.soon} variant="outlined" className="h-5 border-line text-[10px] text-muted" />
              )}
            </ListItemButton>
          )
        })}
      </List>

      <div className="m-3 flex items-center gap-2 rounded-lg border border-line px-3 py-2.5">
        <StatusDot />
        <Typography className="text-xs text-muted">{t.dashboard.available}</Typography>
      </div>
    </div>
  )
}
