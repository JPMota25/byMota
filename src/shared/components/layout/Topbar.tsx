import { Link } from 'react-router'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import GitHub from '@mui/icons-material/GitHub'
import LinkedIn from '@mui/icons-material/LinkedIn'
import { paths } from '../../../router/routes'
import { socialLinks } from '../../constants/socialLinks'
import { useLocale } from '../../i18n/useLocale'
import { LanguageToggle } from '../LanguageToggle'
import { ThemeToggle } from '../ThemeToggle'
import { SocialIconButton } from './SocialIconButton'

/** Fixed top bar: logo, toggles and social links. */
export function Topbar() {
  const { t } = useLocale()

  return (
    <AppBar position="fixed" className="border-b border-line bg-bg/80 backdrop-blur">
      <Toolbar className="mx-auto h-16 w-full max-w-7xl gap-2 px-4 md:px-6">
        <Link to={paths.dashboard} aria-label={t.topbar.home} className="mr-auto flex items-center gap-3">
          <span className="grid size-8 place-items-center rounded-lg bg-primary font-mono text-sm font-bold text-bg">
            bM
          </span>
          <span className="text-lg font-semibold tracking-tight text-fg">byMota</span>
        </Link>

        <LanguageToggle />
        <ThemeToggle />
        <SocialIconButton href={socialLinks.github} label="GitHub" icon={GitHub} />
        <SocialIconButton href={socialLinks.linkedin} label="LinkedIn" icon={LinkedIn} />
      </Toolbar>
    </AppBar>
  )
}
