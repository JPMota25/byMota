import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router'
import { paths } from '../../../router/routes'
import { socialLinks } from '../../constants/socialLinks'
import { useLocale } from '../../i18n/useLocale'
import { LanguageToggle } from '../LanguageToggle'
import { SocialIconButton } from './SocialIconButton'

/** Sticky top bar: logo, social links and language toggle. */
export function Topbar() {
  const { t } = useLocale()

  return (
    <Box component="header" className="sticky top-0 z-10 border-b border-line bg-bg">
      <Stack
        direction="row"
        className="mx-auto h-[60px] max-w-[1280px] items-center justify-between gap-4 pl-5 pr-3 md:h-16 md:px-8"
      >
        <Link
          component={RouterLink}
          to={paths.dashboard}
          aria-label={t.topbar.home}
          className="flex items-center gap-2.5 text-fg"
        >
          <Box
            component="span"
            className="grid size-7 place-items-center rounded-lg bg-primary font-mono text-[11px] font-semibold tracking-[-0.02em] text-on-primary md:size-[30px] md:text-xs"
          >
            bM
          </Box>
          <Typography component="span" className="text-[15px] font-semibold tracking-[-0.01em]">
            byMota
          </Typography>
        </Link>

        <Stack direction="row" className="items-center gap-0.5 md:gap-1.5">
          <SocialIconButton href={socialLinks.github} label="GitHub" icon="github" />
          <SocialIconButton href={socialLinks.linkedin} label="LinkedIn" icon="linkedin" />
          <LanguageToggle />
        </Stack>
      </Stack>
    </Box>
  )
}