import AppBar from '@mui/material/AppBar'
import IconButton from '@mui/material/IconButton'
import Toolbar from '@mui/material/Toolbar'
import GitHub from '@mui/icons-material/GitHub'
import LinkedIn from '@mui/icons-material/LinkedIn'
import MenuRounded from '@mui/icons-material/MenuRounded'
import { socialLinks } from '../../constants/socialLinks'
import { useLocale } from '../../i18n/useLocale'
import { LanguageToggle } from '../LanguageToggle'
import { ThemeToggle } from '../ThemeToggle'
import { Breadcrumb } from './Breadcrumb'
import { SocialIconButton } from './SocialIconButton'

interface TopbarProps {
  /** Opens the mobile drawer. */
  onOpenMenu: () => void
}

/** Fixed top bar: menu button (mobile), breadcrumb, toggles and social links. */
export function Topbar({ onOpenMenu }: TopbarProps) {
  const { t } = useLocale()

  return (
    <AppBar position="fixed" className="border-b border-line bg-bg/80 backdrop-blur md:w-[calc(100%-16rem)]">
      <Toolbar className="h-16 gap-2 px-4 md:px-6">
        <IconButton aria-label={t.nav.openMenu} onClick={onOpenMenu} className="-ml-2 text-muted md:hidden">
          <MenuRounded />
        </IconButton>

        <Breadcrumb />

        <LanguageToggle />
        <ThemeToggle />
        <SocialIconButton href={socialLinks.github} label="GitHub" icon={GitHub} />
        <SocialIconButton href={socialLinks.linkedin} label="LinkedIn" icon={LinkedIn} />
      </Toolbar>
    </AppBar>
  )
}
