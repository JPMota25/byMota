import { useLocation } from 'react-router'
import Typography from '@mui/material/Typography'
import { paths } from '../../../router/routes'
import { useLocale } from '../../i18n/useLocale'

/** "Dashboard / <page>" trail shown in the top bar. */
export function Breadcrumb() {
  const { t } = useLocale()
  const { pathname } = useLocation()
  const pageTitles: Record<string, string> = { [paths.dashboard]: t.nav.overview, [paths.labs]: t.nav.labs }
  const pageTitle = pageTitles[pathname] ?? t.notFound.title

  return (
    <Typography className="flex-1 truncate text-sm text-muted">
      <span className="hidden sm:inline">
        {t.topbar.dashboard} <span className="mx-1.5 text-muted/50">/</span>
      </span>
      <span className="font-medium text-fg">{pageTitle}</span>
    </Typography>
  )
}
